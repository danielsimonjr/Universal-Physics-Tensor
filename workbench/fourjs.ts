/** FourJS adapter kept outside the UPT numerical kernel. */
import { BufferGeometry } from '@danielsimonjr/fourjs/geometry';
import { UnlitMaterial } from '@danielsimonjr/fourjs/materials';
import { Mesh } from '@danielsimonjr/fourjs/render';
import { createFullscreenViewport, OrthographicCamera, resolveWorldTransforms, Scene } from '@danielsimonjr/fourjs/scene';
import type { EngineTensor, TensorEngine } from '../src/numerical/tensor-engine.js';
import type { NestedArray } from '../src/numerical/types.js';

export { SvgRenderer } from '@danielsimonjr/fourjs/render-svg';

/**
 * Snapshot a two-axis slice of an engine tensor into one indexed FourJS mesh.
 * Supply one selector per axis, e.g. [0, 'column', 1, 'row', 0, 0]. Numeric
 * selectors are zero-based. Red and blue encode positive and negative values
 * relative to the largest magnitude in this slice. White represents zero.
 *
 * Render with renderer.render(slice.scene, [slice.view]). Call slice.dispose()
 * when replacing it. The caller retains ownership of the tensor and renderer.
 */
export function createTensorSlice(
  engine: Pick<TensorEngine, 'toNested'>,
  tensor: EngineTensor,
  selectors: readonly ('row' | 'column' | number)[],
) {
  const { shape } = tensor;
  const rowAxis = selectors.indexOf('row');
  const columnAxis = selectors.indexOf('column');
  if (selectors.length !== shape.length || rowAxis < 0 || columnAxis < 0) {
    throw new RangeError('Select one row axis, one column axis and fix each remaining axis.');
  }
  const fixed = Array.from(shape, (size, axis) => {
    if (!Number.isSafeInteger(size) || size <= 0) throw new RangeError('Expected a nonempty tensor.');
    if (axis === rowAxis || axis === columnAxis) return 0;
    const index = selectors[axis];
    if (typeof index !== 'number' || !Number.isInteger(index) || index < 0 || index >= size) {
      throw new RangeError(`Invalid fixed index for axis ${axis}.`);
    }
    return index;
  });
  const rows = shape[rowAxis];
  const columns = shape[columnAxis];
  const count = rows * columns;
  const data = engine.toNested(tensor);
  const values = new Float64Array(count);
  const indices = fixed.slice();
  let maxAbs = 0;
  for (let i = 0; i < count; i++) {
    indices[rowAxis] = Math.floor(i / columns);
    indices[columnAxis] = i % columns;
    let component: NestedArray = data;
    if (data instanceof Float64Array) {
      const offset = indices.reduce((n, index, axis) => n * shape[axis] + index, 0);
      component = data[offset];
    } else {
      for (const index of indices) {
        if (typeof component === 'number' || component == null) throw new RangeError('Invalid tensor shape.');
        component = component[index];
      }
    }
    if (typeof component !== 'number' || !Number.isFinite(component)) {
      throw new RangeError('Each displayed component must be a finite scalar.');
    }
    values[i] = component;
    maxAbs = Math.max(maxAbs, Math.abs(component));
  }

  // Duplicate corners between cells to keep each cell's colour constant.
  const positions = new Float32Array(count * 12);
  const colors = new Float32Array(count * 16);
  const triangles = new Uint32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const x = i % columns;
    const y = rows - Math.floor(i / columns) - 1;
    const v = 4 * i;
    positions.set([x, y, 0, x + 1, y, 0, x + 1, y + 1, 0, x, y + 1, 0], v * 3);
    triangles.set([v, v + 1, v + 2, v, v + 2, v + 3], i * 6);
    const level = maxAbs === 0 ? 0 : values[i] / maxAbs;
    const tint = 1 - Math.abs(level);
    const rgba = [level > 0 ? 1 : tint, tint, level < 0 ? 1 : tint, 1];
    for (let j = v; j < v + 4; j++) colors.set(rgba, j * 4);
  }
  const geometry = new BufferGeometry({ positions, colors, indices: triangles });
  const material = new UnlitMaterial({ vertexColors: true });
  const scene = new Scene();
  const camera = new OrthographicCamera({ left: 0, right: columns, bottom: 0, top: rows });
  camera.position.set(0, 0, 1);
  scene.add(camera);
  scene.add(new Mesh(geometry, material));
  resolveWorldTransforms(scene);
  return {
    scene, view: createFullscreenViewport(camera), rows, columns, maxAbs,
    /** Inspect a normalized position in [0, 1) from the viewport's top left. */
    pick(u: number, v: number) {
      if (!(u >= 0 && u < 1 && v >= 0 && v < 1)) return undefined;
      const indices = fixed.slice();
      indices[rowAxis] = Math.floor(v * rows);
      indices[columnAxis] = Math.floor(u * columns);
      return { indices, value: values[indices[rowAxis] * columns + indices[columnAxis]] };
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
