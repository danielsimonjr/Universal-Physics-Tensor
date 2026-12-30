/**
 * MemoryJS projections for the equation map. Each equation contributes one link for
 * every pair of distinct canonical quantities and one arc per source to its target.
 * Layout retains repeated co-occurrences. Unweighted paths use distinct neighbours.
 * A hub or community describes the drawing and carries no physical evidence.
 *
 * @module composition/graph-structure
 */

import type { Relation } from '@danielsimonjr/memoryjs/types';
import { memoryGraph } from '../core/memory-graph.js';
import type { BridgeEdge } from './edge.js';
import { louvainCommunities } from '@danielsimonjr/mathts-functions';
import { quantityCanonicalizer } from './quantity-clusters.js';

/** The label every community report and printout carries, so a reader never takes a layout for physics. @internal */
export const COMMUNITY_METHOD = 'layout communities (Louvain, heuristic)' as const;

/** The quantity graph of a composition graph. @internal */
export interface QuantityGraph {
  /** Canonical names in first-seen order, including isolated targets. */
  readonly names: readonly string[];
  /** One relation per equation and unordered pair. */
  readonly undirected: Relation[];
  /** Source to target arcs, without self references. */
  readonly directed: Relation[];
}

/**
 * Project canonical source and target names into sparse MemoryJS relations.
 * Omitted projections stay empty. In particular, a directed search takes
 * one arc per source without constructing all pairs in a wide equation.
 * @internal
 */
export function quantityGraph(
  edges: readonly BridgeEdge[],
  projection: 'directed' | 'undirected' | 'both' = 'both',
): QuantityGraph {
  const canon = quantityCanonicalizer();
  const names = new Set<string>();
  const undirected: Relation[] = [];
  const directed: Relation[] = [];
  for (const edge of edges) {
    const sources = new Set(edge.sources.map(s => canon(s.name)));
    const target = canon(edge.target.name);
    for (const from of sources) {
      names.add(from);
      if (projection !== 'undirected' && from !== target) directed.push({ from, to: target, relationType: edge.id });
    }
    names.add(target);
    if (projection === 'directed') continue;
    const members = [...sources.add(target)];
    for (const [i, from] of members.entries()) {
      for (let j = i + 1; j < members.length; j++) {
        undirected.push({ from, to: members[j], relationType: edge.id });
      }
    }
  }
  return { names: [...names], undirected, directed };
}

/** One layout community: a set of quantities a drawing may place together. @internal */
export interface LayoutCommunity {
  /** Sorted canonical quantity names. */
  readonly quantities: readonly string[];
  readonly size: number;
}

/** The community report of the largest connected component. @internal */
export interface CommunityReport {
  /** Always {@link COMMUNITY_METHOD}: the reading is a layout heuristic. */
  readonly method: typeof COMMUNITY_METHOD;
  /** Quantity nodes in the largest component (0 on an empty graph). */
  readonly componentSize: number;
  /** Communities, largest first, then by first quantity. */
  readonly communities: readonly LayoutCommunity[];
}

/**
 * Select the largest component with MemoryJS. Its Louvain method has no weighted
 * matrix input and collapses the catalog to one group in 6.2. Use the weighted
 * MathTS layout kernel on this component alone, preserving first-seen order.
 *
 * @internal
 */
export async function communitiesOf(edges: readonly BridgeEdge[]): Promise<CommunityReport> {
  const { names, undirected } = quantityGraph(edges, 'undirected');
  if (!names.length) return { method: COMMUNITY_METHOD, componentSize: 0, communities: [] };
  const { components } = await memoryGraph(names, undirected).findConnectedComponents();
  components.sort((a, b) => b.length - a.length || a[0].localeCompare(b[0]));
  const inside = new Set(components[0]);
  const largest = names.filter(name => inside.has(name));
  const index = new Map(largest.map((name, i) => [name, i]));
  const weights = largest.map(() => Array<number>(largest.length).fill(0));
  for (const { from, to } of undirected) {
    const i = index.get(from);
    const j = index.get(to);
    if (i === undefined || j === undefined) continue;
    weights[i][j]++;
    weights[j][i]++;
  }
  const communities = louvainCommunities(weights).map(group => ({
    quantities: group.map(i => largest[i]).sort(), size: group.length,
  }));
  communities.sort((a, b) => b.size - a.size || a.quantities[0].localeCompare(b.quantities[0]));
  return { method: COMMUNITY_METHOD, componentSize: largest.length, communities };
}

/** One derivation cycle: quantities each derivable from the others round a loop, and the equations closing it. @internal */
export interface DerivationCycle {
  /** Sorted canonical quantity names of the strongly connected component (at least two). */
  readonly quantities: readonly string[];
  /** Ids of the equations with a source and the target inside the component, in graph order. */
  readonly edges: readonly string[];
}

/**
 * Strong components of the directed graph. MemoryJS exposes weak components,
 * so use its directional neighbour queries in the two passes of Kosaraju's
 * algorithm. The explicit stack also handles long chains without recursion.
 *
 * @internal
 */
export function derivationCycles(edges: readonly BridgeEdge[]): DerivationCycle[] {
  const { names, directed } = quantityGraph(edges, 'directed');
  const graph = memoryGraph(names, directed);
  const seen = new Set<string>();
  const order: string[] = [];
  for (const root of names) {
    const stack = [{ name: root, finish: false }];
    while (stack.length) {
      const { name, finish } = stack.pop()!;
      if (finish) { order.push(name); continue; }
      if (seen.has(name)) continue;
      seen.add(name);
      stack.push({ name, finish: true });
      for (const { neighbor } of graph.getNeighborsWithRelations(name, { direction: 'outgoing' })) {
        if (!seen.has(neighbor)) stack.push({ name: neighbor, finish: false });
      }
    }
  }
  const component = new Map<string, string[]>();
  const cycles: { quantities: string[]; edges: string[] }[] = [];
  for (const root of order.reverse()) {
    if (component.has(root)) continue;
    const quantities: string[] = [];
    const stack = [root];
    while (stack.length) {
      const name = stack.pop()!;
      if (component.has(name)) continue;
      component.set(name, quantities);
      quantities.push(name);
      for (const { neighbor } of graph.getNeighborsWithRelations(name, { direction: 'incoming' })) {
        if (!component.has(neighbor)) stack.push(neighbor);
      }
    }
    if (quantities.length > 1) cycles.push({ quantities: quantities.sort(), edges: [] });
  }
  const byGroup = new Map(cycles.map(c => [c.quantities, c.edges]));
  const canon = quantityCanonicalizer();
  for (const edge of edges) {
    const target = canon(edge.target.name);
    const group = component.get(target)!;
    if (group.length > 1 && edge.sources.some(s => {
      const from = canon(s.name);
      return from !== target && component.get(from) === group;
    })) byGroup.get(group)!.push(edge.id);
  }
  cycles.sort((a, b) => b.quantities.length - a.quantities.length || a.quantities[0].localeCompare(b.quantities[0]));
  return cycles;
}

/** One quantity's hub rank. @internal */
export interface HubRank {
  readonly quantity: string;
  /** Normalised betweenness centrality in the undirected quantity graph: 0 for a leaf, 1 for the centre of a star. */
  readonly betweenness: number;
  /** Distinct quantities it shares an equation with. */
  readonly degree: number;
}

/**
 * Exact unweighted betweenness on demand. A repeated pair contributes one hop.
 * MemoryJS 6.2 visits both orientations and multiplies by 2/((n−1)(n−2)).
 * Divide its result by two for the fraction of ordered pairs used by UPT.
 *
 * @internal
 */
export async function rankHubs(edges: readonly BridgeEdge[]): Promise<HubRank[]> {
  const { names, undirected } = quantityGraph(edges, 'undirected');
  const distinct = new Map<string, Relation>();
  for (const link of undirected) {
    const key = JSON.stringify([link.from, link.to].sort());
    distinct.set(key, link);
  }
  const graph = memoryGraph(names, [...distinct.values()]);
  const { scores } = await graph.calculateBetweennessCentrality({ approximate: false });
  const ranks = names.map(quantity => {
    const score = scores.get(quantity);
    if (score === undefined || !Number.isFinite(score)) throw new Error('Invalid MemoryJS centrality for ' + quantity);
    const degree = graph.getNeighborsWithRelations(quantity, { direction: 'both' }).length;
    return { quantity, betweenness: score / 2, degree };
  });
  ranks.sort((a, b) => b.betweenness - a.betweenness || a.quantity.localeCompare(b.quantity));
  return ranks;
}
