/**
 * MathTS, MemoryJS and the YAML parser are required at their exact versions.
 * Rendering and embedding peers stay optional.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8'));

const LIBRARIES: Record<string, string> = {
  '@danielsimonjr/mathts-autograd': '0.7.4',
  '@danielsimonjr/mathts-core': '0.33.3',
  '@danielsimonjr/mathts-expression': '0.16.1',
  '@danielsimonjr/mathts-functions': '0.94.2',
  '@danielsimonjr/mathts-matrix': '0.16.3',
  '@danielsimonjr/mathts-tensor': '0.6.1',
  '@danielsimonjr/memoryjs': '6.2.0',
};

/** The exact version of the YAML parser that the models file reader loads. */
const YAML_VERSION = '2.9.1';

/** The lowest Node version an `engines.node` range such as `>=22.12` admits, as `[major, minor]`. */
function floorOf(range: string): [number, number] {
  const m = /^>=\s*(\d+)(?:\.(\d+))?/.exec(range);
  if (!m) throw new Error(`not a >= range: ${range}`);
  return [Number(m[1]), Number(m[2] ?? 0)];
}

describe('engines.node is at least every MathTS and MemoryJS dependency\'s floor', () => {
  // A library whose floor is below a dependency's installs on a Node the dependency refuses.
  it.each(Object.keys(LIBRARIES))('%s', (name) => {
    const dep = JSON.parse(readFileSync(resolve(root, 'node_modules', name, 'package.json'), 'utf-8')) as {
      engines?: { node?: string };
    };
    const theirs = dep.engines?.node;
    expect(theirs, `${name} declares engines.node`).toBeDefined();
    const [tm, tn] = floorOf(theirs!);
    const [om, on] = floorOf(pkg.engines.node);
    expect(om > tm || (om === tm && on >= tn), `UPT ${pkg.engines.node} is below ${name} ${theirs}`).toBe(true);
  });

  it('control: the range reader orders minors numerically', () => {
    expect(floorOf('>=22.12')).toEqual([22, 12]);
    expect(floorOf('>=18.0.0')).toEqual([18, 0]);
    expect(() => floorOf('^22')).toThrow();
  });
});

describe('package.json dependency blocks', () => {
  it('requires the published MathTS and MemoryJS packages and the pinned yaml parser, and has no optionalDependencies', () => {
    expect(pkg.optionalDependencies ?? {}).toEqual({});
    expect(pkg.dependencies).toEqual({ ...LIBRARIES, yaml: YAML_VERSION });
  });

  it('pins yaml to one exact version: no range', () => {
    expect(pkg.dependencies.yaml).toMatch(/^\d+\.\d+\.\d+$/);
    // Control: the pattern refuses a range.
    expect('^2.9.1').not.toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('publishes models.yaml, which the reader opens at run time from the package root', () => {
    expect(pkg.files).toContain('models.yaml');
  });

  it('does not list the MathTS packages that src/ never imports', () => {
    for (const name of ['wasm', 'parallel', 'workerpool']) {
      expect(pkg.dependencies[`@danielsimonjr/mathts-${name}`], name).toBeUndefined();
    }
  });

  it('keeps @viz-js/viz (mirrored as a devDependency) and @huggingface/transformers (not installed) as optional peers', () => {
    expect(pkg.peerDependencies).toEqual({ '@danielsimonjr/sciengjs': '1.5.0', '@huggingface/transformers': '^4.3.2', '@viz-js/viz': '^3.28.0' });
    expect(pkg.peerDependenciesMeta).toEqual({ '@danielsimonjr/sciengjs': { optional: true }, '@huggingface/transformers': { optional: true }, '@viz-js/viz': { optional: true } });
    expect(pkg.devDependencies['@danielsimonjr/sciengjs']).toBe('1.5.0');
    expect(pkg.devDependencies['@viz-js/viz']).toBe('^3.28.0');
    // The embedding library is not a devDependency: a CLI test asserts library-not-installed,
    // and CI installs no native onnxruntime addon.
    expect(pkg.devDependencies['@huggingface/transformers']).toBeUndefined();
    for (const name of Object.keys(LIBRARIES)) {
      expect(pkg.peerDependencies[name], name).toBeUndefined();
      expect(pkg.devDependencies[name], name).toBeUndefined();
    }
  });
});
