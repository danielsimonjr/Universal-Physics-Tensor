import { describe, expect, it, vi } from 'vitest';
import { runCli } from '../../src/cli/main.js';
import * as printer from '../../src/cli/expr-print.js';
import * as notation from '../../src/visualization/notation.js';
import { capture, text } from '../helpers/cli.js';

async function symbolic(...args: string[]) {
  const c = capture();
  const code = await runCli(['symbolic', ...args], c.io);
  return { code, stdout: text(c), stderr: c.err.join('') };
}

describe('symbolic equation rendering', () => {
  it('renders a single standalone SVG from the selected LaTeX result', async () => {
    const render = vi.spyOn(notation, 'renderNotation');
    try {
      const report = await symbolic('--json');
      expect(report.code).toBe(0);
      const rows = JSON.parse(report.stdout).result;
      expect(rows).toHaveLength(2);
      expect(render).not.toHaveBeenCalled();
      const svg = await symbolic('--chain=CT-1b', '--render=svg');
      expect(svg.code, svg.stderr).toBe(0);
      expect(render).toHaveBeenCalledExactlyOnceWith({ equation: rows[1].latex }, { format: 'svg' });
      expect(svg.stdout).toMatch(/^<svg\b[\s\S]*<path\b[\s\S]*<\/svg>\s*$/);
      expect(svg.stderr).toBe('');
    } finally {
      render.mockRestore();
    }
  });

  it('renders CT-1 MathML with the Boltzmann factor cancelled only under --simplify', async () => {
    for (const simplify of [false, true]) {
      const r = await symbolic('--render=mathml', '--chain=CT-1', ...(simplify ? ['--simplify'] : []));
      expect(r.code, r.stderr).toBe(0);
      expect(r.stdout).toMatch(/^<math\b[\s\S]*<mfrac>[\s\S]*<\/math>\s*$/);
      expect(r.stdout).toContain('<mtext>landauer-erasure-energy</mtext>');
      expect(r.stdout).not.toContain('hawking-temperature');
      expect(r.stdout.includes('<msub>')).toBe(!simplify);
    }
  });

  it.each([
    [['--render=svg'], '--chain'],
    [['--render=svg', '--chain=CT'], 'CT-1b'],
    [['--chain=CT-1'], '--render'],
    [['--render=html', '--chain=CT-1'], 'mathml'],
    [['--render=svg', '--chain=CT-1', '--chain=CT-1b'], 'more than once'],
    [['--json', '--render=svg', '--chain=CT-1'], '--json'],
  ] as [string[], string][])('refuses %j without partial markup', async (args, hint) => {
    const r = await symbolic(...args);
    expect(r).toMatchObject({ code: 2, stdout: '' });
    expect(r.stderr).toContain(hint);
  });

  it('reports an unprintable AST before invoking SciEngJS', async () => {
    const latex = vi.spyOn(printer, 'printLatex').mockReturnValueOnce(null);
    try {
      const r = await symbolic('--chain=CT-1', '--render=svg');
      expect(r).toMatchObject({ code: 1, stdout: '' });
      expect(r.stderr).toMatch(/CT-1.*LaTeX.*without --render/);
    } finally {
      latex.mockRestore();
    }
  });

  it('distinguishes an absent peer from a rejected equation', async () => {
    const missing = Object.assign(new Error("Cannot find package '@danielsimonjr/sciengjs'"), {
      code: 'ERR_MODULE_NOT_FOUND',
    });
    const render = vi.spyOn(notation, 'renderNotation')
      .mockRejectedValueOnce(missing)
      .mockRejectedValueOnce(new Error('invalid TeX'));
    try {
      const args = ['--chain=CT-1b', '--render=svg'];
      const absent = await symbolic(...args);
      expect(absent).toMatchObject({ code: 1, stdout: '' });
      expect(absent.stderr).toContain('npm install @danielsimonjr/sciengjs');
      const refused = await symbolic(...args);
      expect(refused).toMatchObject({ code: 1, stdout: '' });
      expect(refused.stderr).toMatch(/CT-1b.*invalid TeX/);
      expect(refused.stderr).not.toContain('npm install');
    } finally {
      render.mockRestore();
    }
  });
});
