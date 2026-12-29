/** Generate the project site with the same source resolver as docs/user/api.md. */
import { readFileSync } from 'node:fs';
import { publicSymbolMeta, topLevelNames } from './public-tsdoc-gaps.ts';
import { writeSite } from './site.mjs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const github = pkg.repository.url.replace(/^git\+|\.git$/g, '');
const readme = readFileSync('README.md', 'utf8').replaceAll('\r\n', '\n');
const install = readme.match(/## Quick Start\n\n```bash\n([^\n]+)/)?.[1];
const example = readme.match(/## First five minutes\n\n```bash\n([^\n]+)/)?.[1];
if (!install || !example) throw new Error('Check the README installation and first example');

function entries(file, via, group) {
  const { runtime, types } = topLevelNames(file);
  const rows = [];
  for (const name of [...runtime, ...types]) {
    // This namespace binding has no declaration. Its members have their own section.
    if (via === 'root' && name === 'atlas') continue;
    const meta = publicSymbolMeta(name, via);
    if (!meta) throw new Error(`Cannot resolve ${via} export ${name}`);
    rows.push({
      group,
      name,
      signature: meta.header,
      description: meta.summary,
      href: `${github}/blob/master/src/${meta.file}`,
    });
  }
  return rows;
}

writeSite(process.argv[2] ?? 'site', {
  name: 'Universal Physics Tensor Framework',
  pitch: pkg.description,
  github,
  docs: `${github}/tree/master/docs`,
  npm: `https://www.npmjs.com/package/${pkg.name}`,
  features: [
    ['Bridge equations', 'Explore equations that connect physical regimes. Check assumptions and known limits.'],
    ['Model atlas', 'Inspect relations between models, their conditions and their counterexamples.'],
    ['Command line', 'Evaluate expressions, check dimensions and search for equations with upt.'],
  ],
  install,
  quickStart: example,
  entries: [
    ...entries('index.ts', 'root', pkg.name),
    ...entries('atlas/public.ts', 'atlas', 'atlas namespace'),
    ...['numerical/mathts-engine', 'visualization/notation'].flatMap(path =>
      entries(`${path}.ts`, path, `${pkg.name}/${path}`)),
  ],
});
