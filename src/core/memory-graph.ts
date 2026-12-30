/**
 * Read-only MemoryJS graph over one UPT projection. The caller supplies the node order,
 * the relation direction, and whether repeated occurrences are distinct observations.
 * Traversal needs no database, credentials, background service or persisted entity IDs.
 *
 * @module core/memory-graph
 */

import { GraphTraversal } from '@danielsimonjr/memoryjs/core';
import { NameIndex, RelationIndex } from '@danielsimonjr/memoryjs/utils';
import type { IGraphStorage, Relation } from '@danielsimonjr/memoryjs/types';

/** Index a single snapshot for MemoryJS traversal. Relations can repeat for weighted layouts. @internal */
export function memoryGraph(names: readonly string[], relations: Relation[]): GraphTraversal {
  const entities = names.map(name => ({ name, entityType: 'node', observations: [] }));
  const nodes = new NameIndex();
  nodes.build(entities);
  if (nodes.size !== names.length) throw new Error('Duplicate MemoryJS node name');
  for (const { from, to } of relations) {
    if (!nodes.has(from) || !nodes.has(to)) throw new Error('Unknown MemoryJS endpoint: ' + from + ' → ' + to);
  }
  const links = new RelationIndex();
  links.build(relations);
  const snapshot = { entities, relations };
  const readOnly = async (): Promise<never> => { throw new Error('Read-only UPT graph'); };
  const storage: IGraphStorage = {
    cachedGraph: snapshot,
    loadGraph: async () => snapshot,
    ensureLoaded: async () => {},
    isLoaded: () => true,
    getEntityByName: name => nodes.get(name),
    hasEntity: name => nodes.has(name),
    getEntityTypes: () => entities.length ? ['node'] : [],
    getEntitiesByType: type => type.toLowerCase() === 'node' ? entities.slice() : [],
    getLowercased: () => undefined,
    getRelationsFrom: name => links.getRelationsFrom(name),
    getRelationsTo: name => links.getRelationsTo(name),
    getRelationsFor: name => links.getRelationsFor(name),
    hasRelations: name => links.hasRelations(name),
    getFilePath: () => ':memory:',
    getPendingAppends: () => 0,
    clearCache: () => {},
    getGraphForMutation: readOnly,
    saveGraph: readOnly,
    appendEntity: readOnly,
    appendRelation: readOnly,
    updateEntity: readOnly,
    compact: readOnly,
  };
  return new GraphTraversal(storage);
}

/** Distinct undirected neighbours for common-neighbour and Katz scores. @internal */
export function neighbourSets(names: readonly string[], relations: Relation[]): Map<string, Set<string>> {
  const graph = memoryGraph(names, relations);
  const adj = new Map<string, Set<string>>();
  for (const name of names) {
    const links = graph.getNeighborsWithRelations(name, { direction: 'both' });
    adj.set(name, new Set(links.map(link => link.neighbor)));
  }
  return adj;
}
