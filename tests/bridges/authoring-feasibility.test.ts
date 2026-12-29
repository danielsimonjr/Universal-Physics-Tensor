/**
 * One reversible, in-memory authoring experiment. The only editable field is
 * an existing relation's expression. No bridge is registered or written.
 */
import { isDeepStrictEqual } from 'node:util';
import { describe, expect, it } from 'vitest';
import { catalogFormalRef, catalogProofProblems } from '../../src/atlas/catalog-formal-ref.js';
import { catalogEntry, catalogRelations, loadCatalog } from '../../src/bridges/catalog-load.js';
import type { CatalogFileRecord } from '../../src/bridges/catalog-types.js';
import { parseDeclaredExpression } from '../../src/bridges/expr-parse.js';
import { evaluateCatalogRelation, relationDomain } from '../../src/bridges/relation-eval.js';
import { checkedDataFile, dataSchema, parseDataFile } from '../../src/core/data-file.js';
import { CONSTANTS } from '../../src/dimensional/symbolic-constants.js';
import { parseUnit } from '../../src/dimensional/units.js';
import { validate } from '../../src/dimensional/validator.js';

const file = 'bridge-catalog.json';
const source = checkedDataFile(file) as CatalogFileRecord;
const original = catalogRelations().find(row => row.target === 'landauer-erasure-energy')!;
const id = original.catalogId!;
const entry = catalogEntry(id)!;
const parameter = source.evaluators.find(row => row.catalogId === id)!.parameters[0]!;

function draft(expression: string) {
  const relations = source.relations.map(row => row.id === original.id ? { ...row, expression } : row);
  const text = JSON.stringify({ ...source, relations });
  const record = parseDataFile(file, text, dataSchema(file)) as CatalogFileRecord;
  const loaded = loadCatalog(record);
  const relation = loaded.relations.find(row => row.id === original.id)!;
  const dimensions = new Map([
    [parameter.quantity, parseUnit(parameter.unit).dim],
    ['k_B', CONSTANTS.k_B!.dim],
  ]);
  const tree = parseDeclaredExpression(relation.expression, dimensions);
  const result = validate(tree);
  if (!result.ok || !isDeepStrictEqual(result.inferredDimension, parseUnit('J').dim)) {
    throw new Error('expected energy');
  }
  const reference = original.reference!;
  const value = evaluateCatalogRelation(relation, reference.inputs);
  if (!Number.isFinite(value) || Math.abs(value / reference.value - 1) > 1e-12) {
    throw new Error('does not reproduce the reference value');
  }
  // Agreement at one point cannot authorize a different expression under the same formal key.
  if (!isDeepStrictEqual(tree, parseDeclaredExpression(original.expression, dimensions))) {
    throw new Error('changed expression tree requires independent review');
  }
  return { record, loaded, relation };
}

describe('Landauer expression review against the catalog', () => {
  it('round-trips an equivalent edit, preserving units, regime, citations and manifest identity', () => {
    const expression = '(' + original.expression + ')';
    const { record, loaded, relation } = draft(expression);
    expect(relation).toEqual({ ...original, expression });
    const row = loaded.entries.find(item => item.id === id)!;
    expect(row).toEqual(entry);
    expect(row.references.some(source => source.includes('Landauer 1961'))).toBe(true);
    expect(relation.citation).toContain('Landauer 1961');
    expect(row.formalKey).toBeDefined();
    expect(catalogProofProblems([row])).toEqual([]);
    expect(catalogProofProblems([{ ...row, theorem: 'wrong' }])).not.toEqual([]);
    expect(catalogFormalRef(id)!.statement).toBe(row.theorem);
    expect(relation.confidence).toBe(entry.status);
    expect(loaded.evaluators.find(item => item.catalogId === id)!.parameters)
      .toEqual([expect.objectContaining({ quantity: 'temperature', unit: 'K', temperature: 'absolute' })]);
    const allowed = relationDomain(relation).predicate;
    expect([-1, 0, 300, Infinity].map(temperature => allowed({ temperature }))).toEqual([false, true, true, false]);
    const atRoomTemperature = evaluateCatalogRelation(relation, { temperature: 300 });
    expect(atRoomTemperature / (1.380649e-23 * 300 * Math.LN2)).toBeCloseTo(1, 14);

    // Undo the edit in the re-read file, including all untouched metadata.
    const restored = record.relations.map(r => r.id === original.id ? { ...r, expression: original.expression } : r);
    expect({ ...record, relations: restored }).toEqual(source);
  });

  it('refuses a syntactically valid assignment before evaluation', () => {
    expect(() => draft('temperature = 1')).toThrow(/AssignmentNode/);
  });

  it('refuses an undeclared symbol and a dimensionally wrong result', () => {
    expect(() => draft('k_B*temperatur*ln(2)')).toThrow(/undeclared symbol 'temperatur'/);
    expect(() => draft('temperature')).toThrow(/expected energy/);
  });

  it('keeps an algebraically equivalent but structurally new expression out of the pilot', () => {
    expect(() => draft('1*(' + original.expression + ')')).toThrow(/independent review/);
  });

  it('detects a doubled coefficient even when dimensions still agree', () => {
    expect(() => draft('2*(' + original.expression + ')')).toThrow(/reference value/);
  });
});
