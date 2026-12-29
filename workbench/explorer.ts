import { formatQuantityLatex } from '../src/visualization/notation.js';
import { createTensorSlice, SvgRenderer } from './fourjs.js';

// The offline file carries the exact MathTS output computed by build.mjs.
const { shape, values } = JSON.parse(document.querySelector('#tensor')!.textContent!) as {
  shape: number[];
  values: number[];
};
const tensor = { shape };
const components = new Float64Array(values);
const engine = { toNested: () => components };
const axes = Array.from('ijkl', name => {
  const label = document.createElement('label');
  const select = document.createElement('select');
  for (const index of ['0', '1', '2']) select.add(new Option(index, index));
  label.append(name, select);
  document.querySelector('#axes')!.append(label);
  return select;
});
const canvas = document.querySelector('svg')!;
const renderer = new SvgRenderer();
await renderer.initialize({ canvas });
renderer.resize(480, 480);
const notation = document.querySelector<HTMLSelectElement>('#notation')!;
let slice: ReturnType<typeof createTensorSlice>;
let row = 0;
let column = 0;

function inspect() {
  const cell = slice.pick((column + 0.5) / slice.columns, (row + 0.5) / slice.rows)!;
  const latex = formatQuantityLatex(cell.value, {
    notation: notation.value === 'engineering' ? 'engineering' : 'scientific', significantDigits: 6,
  });
  const output = document.querySelector('output')!;
  const [mantissa, exponent] = latex.split(' \\times 10^');
  output.textContent = `T[${cell.indices.join(',')}] = ${mantissa}`;
  if (exponent) {
    const sup = document.createElement('sup');
    sup.textContent = exponent.slice(1, -1);
    output.append(' × 10', sup);
  }
}

function draw() {
  slice?.dispose();
  slice = createTensorSlice(engine, tensor, [...axes.map(axis => Number(axis.value)), 'row', 'column']);
  renderer.render(slice.scene, [slice.view]);
  document.querySelector('#scale')!.textContent = `Full colour at ±${slice.maxAbs.toPrecision(6)}`;
  inspect();
}

canvas.onpointermove = canvas.onpointerdown = event => {
  const rect = canvas.getBoundingClientRect();
  const cell = slice.pick((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  if (cell) {
    const [nextRow, nextColumn] = cell.indices.slice(-2);
    if (row === nextRow && column === nextColumn) return;
    row = nextRow;
    column = nextColumn;
    inspect();
  }
};
canvas.onkeydown = event => {
  switch (event.key) {
    case 'ArrowLeft': column = Math.max(0, column - 1); break;
    case 'ArrowRight': column = Math.min(slice.columns - 1, column + 1); break;
    case 'ArrowUp': row = Math.max(0, row - 1); break;
    case 'ArrowDown': row = Math.min(slice.rows - 1, row + 1); break;
    default: return;
  }
  event.preventDefault();
  inspect();
};
for (const axis of axes) axis.onchange = draw;
notation.onchange = inspect;
draw();
