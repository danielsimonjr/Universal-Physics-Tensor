import { describe, expect, it } from 'vitest';
import { MathTSEngine } from '../../src/numerical/mathts-engine.js';
import { createTensorSlice, SvgRenderer } from '../../workbench/fourjs.js';

class RecordingElement {
  readonly attributes = new Map<string, string>();
  readonly children: RecordingElement[] = [];
  readonly ownerDocument = {
    createElementNS: (_ns: string, name: string): RecordingElement => new RecordingElement(name),
  };
  constructor(readonly name: string) {}
  setAttribute(key: string, value: string) { this.attributes.set(key, value); }
  appendChild(child: RecordingElement) { this.children.push(child); }
  removeChild(child: RecordingElement) { this.children.splice(this.children.indexOf(child), 1); }
}

const engine = new MathTSEngine();

describe('FourJS tensor slice', () => {
  it('maps transposed rank-six axes to the original components and snapshots the selection', () => {
    const vector = engine.fromNested([9, 9, 9, 9, 9, 9, 0, 1, 2, 3, 4, 5], [12]);
    const tensor = engine.reshape(vector, [2, 2, 1, 1, 3, 1]);
    const axes: ('row' | 'column' | number)[] = [1, 'column', 0, 0, 'row', 0];
    const slice = createTensorSlice(engine, tensor, axes);
    axes[0] = 0;
    expect([slice.rows, slice.columns, slice.maxAbs]).toEqual([3, 2, 5]);
    expect(slice.pick(0.75, 0.4)).toEqual({ indices: [1, 1, 0, 0, 1, 0], value: 4 });
    expect(slice.pick(0, 0)?.value).toBe(0);
    expect(slice.pick(1, 0)).toBeUndefined();
    expect(slice.pick(0, NaN)).toBeUndefined();
    slice.dispose();
  });

  it('renders signed values with the SVG backend and reuses the surface for a zero slice', async () => {
    const canvas = new RecordingElement('svg');
    const renderer = new SvgRenderer();
    await renderer.initialize({ canvas });
    renderer.resize(300, 100);
    const tensor = engine.fromNested([[[-2, 0, 2]], [[0, 0, 0]]], [2, 1, 3]);
    for (const index of [0, 1]) {
      const slice = createTensorSlice(engine, tensor, [index, 'row', 'column']);
      renderer.render(slice.scene, [slice.view]);
      const polygons = canvas.children.flatMap(group => group.children).filter(child => child.name === 'polygon');
      expect(polygons).toHaveLength(6);
      const fills = polygons.map(p => p.attributes.get('fill'));
      const white = 'rgb(255,255,255)';
      const blue = 'rgb(0,0,255)';
      const red = 'rgb(255,0,0)';
      expect(fills).toEqual(index === 0 ? [blue, blue, white, white, red, red] : Array(6).fill(white));
      expect(polygons[0].attributes.get('points')).toBe('0,100 100,100 100,0');
      expect(slice.maxAbs).toBe(index === 0 ? 2 : 0);
      slice.dispose();
    }
    renderer.dispose();
    expect(canvas.children).toHaveLength(0);
  });

  it('reads a flat row-major Float64Array returned by a numerical backend', () => {
    const flat = { toNested: () => new Float64Array([1, 2, 3, 4, 5, 6, 7, 8]) };
    const slice = createTensorSlice(flat, { shape: [2, 2, 2] }, ['row', 1, 'column']);
    expect(slice.pick(0, 0)?.value).toBe(3);
    expect(slice.pick(0.75, 0.75)?.value).toBe(8);
    slice.dispose();
  });

  it('rejects invalid axes, out-of-bounds indices and nonfinite components', () => {
    const tensor = engine.fromNested([[[1]]], [1, 1, 1]);
    expect(() => createTensorSlice(engine, tensor, ['row', 'column'])).toThrow(RangeError);
    expect(() => createTensorSlice(engine, tensor, ['row', 'column', 'row'])).toThrow(RangeError);
    expect(() => createTensorSlice(engine, tensor, ['row', 'column', 1])).toThrow(RangeError);
    expect(() => createTensorSlice({ toNested: () => [[NaN]] }, { shape: [1, 1] }, ['row', 'column']))
      .toThrow(/finite/);
  });
});
