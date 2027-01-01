import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('builds repeatable project pages from the README and the public TypeScript modules', () => {
  const output = mkdtempSync(join(tmpdir(), 'upt-site-'));
  function build() {
    execFileSync('bun', ['run', 'docs:site', output]);
    return {
      home: readFileSync(join(output, 'index.html'), 'utf8'),
      api: readFileSync(join(output, 'api/index.html'), 'utf8'),
    };
  }
  try {
    const { home, api } = build();
    expect(home).toContain('Universal Physics Tensor Framework');
    expect(home).toContain('npm install universal-physics-tensor');
    expect(home).toContain('npx upt eval &quot;2*pi*sqrt(1/9.81)&quot;');
    expect(home).toContain('href="api/"');
    expect(api).toContain('href="../"');
    for (const page of [home, api]) {
      expect(page).toContain('href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener">Buy me a coffee');
      expect(page).not.toMatch(/(?:href|src)="\/|<script src=/);
    }
    expect(api).toContain('<code>evaluateNumerical</code>');
    expect(api).toContain('Evaluate a validated AST to plain JS.');
    expect(api).toContain('/blob/master/src/atlas/');
    expect(api).toContain('<code>MathTSEngine</code>');
    expect(api).toContain('<code>formatQuantityLatex</code>');
    expect(api).toContain('/blob/master/src/visualization/notation.ts');
    expect(api).not.toContain('<code>publicSymbolMeta</code>');
    expect(build()).toEqual({ home, api });
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});

it('has reference pages with complete type aliases and a page for each published entry point', () => {
  const root = 'docs/reference/exports/';
  for (const name of ['dimensional/ExprNode', 'bridges/ConfrontationOutcome']) {
    const markdown = readFileSync(root + 'upt/' + name + '.md', 'utf8');
    const signature = markdown.split('### TypeScript signatures')[1]?.split('```')[1];
    expect(signature).toContain('type ');
    expect(signature).not.toMatch(/\.\.\.\s*$/);
  }
  const index = readFileSync(root + 'index.md', 'utf8');
  for (const entry of ['upt', 'atlas', 'probe', 'mathts-engine', 'notation']) {
    expect(index).toContain('](' + entry + '/');
  }
});
