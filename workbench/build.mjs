// Generate a portable demo. Only trusted, local TeX is embedded as markup.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { renderNotation } from '../dist/visualization/notation.js';

import { MathTSEngine } from '../dist/numerical/mathts-engine.js';

const engine = new MathTSEngine();
const u = engine.fromNested([2 / 3, -2 / 3, 1 / 3], [3]);
const free = Array.from({ length: 6 }, (_, operand) => ({ operand, axis: 0 }));
const tensor = engine.einsum({ contractions: [], free }, u, u, u, u, u, u);
const data = JSON.stringify({ shape: tensor.shape, values: engine.toNested(tensor).flat(Infinity) });
const equation = await renderNotation({ equation: String.raw`T_{ijklmn}=u_i u_j u_k u_l u_m u_n` }, { format: 'mathml' });
const script = execFileSync('bun', ['build', 'workbench/explorer.ts', '--target=browser', '--minify', '--external=@danielsimonjr/sciengjs'], {
  encoding: 'utf8', maxBuffer: 4 * 1024 * 1024,
});
const page = readFileSync(new URL('explorer.html', import.meta.url), 'utf8')
  .replace('<!-- tensor -->', () => '<script id="tensor" type="application/json">' + data + '</script>')
  .replace('<!-- equation -->', () => equation)
  .replace('<!-- script -->', () => '<script type="module">' + script.replace(/<\/script/gi, '<\\/script') + '</script>');
writeFileSync('workbench/dist.html', page);
console.log('Open workbench/dist.html in a browser.');
