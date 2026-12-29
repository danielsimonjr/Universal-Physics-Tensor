/**
 * `upt regime` — in-process against the built CLI (dist/cli/main.js), the
 * convention of `confront.test.ts` and `main-dispatch.test.ts`.
 *
 * The cases that matter here are the TRI-STATE ones: a coordinate the point
 * never supplied must read as unknown/unchecked, and a regime with no
 * inequality at all must not read as a plain pass.
 */
import '../helpers/dist.js';
import { captureMerged } from '../helpers/cli.js';
import { describe, it, expect } from 'vitest';
import { runCli } from '../../dist/cli/main.js';

describe('upt regime', () => {
  it('lists the family at a stated point (exit 0)', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--at', 'theta0=0.2'], cap.io);
    expect(code).toBe(0);
    const text = cap.lines.join('');
    expect(text).toMatch(/model-pendulum/);
    expect(text).toMatch(/ab-pendulum-linear/);
  });

  it('forms qa from dimensional inputs and checks both signs', async () => {
    for (const [q, status, verdict] of [[0.99, 0, 'valid'], [-1.01, 3, 'VIOLATED']] as const) {
      const cap = captureMerged();
      expect(await runCli(['regime', 'oscillators', '--at', `q=${q}`, 'a=1'], cap.io)).toBe(status);
      expect(cap.lines.join('')).toContain(`ab-chain-wave: ${verdict}`);
      expect(cap.lines.join('')).not.toContain('ignored coordinate');
    }
  });

  it('refuses negative Reynolds numbers in the Stokes–Einstein regime', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime', 'diffusion', '--at', 'Re=-1', 'm=1', 'gamma=1', 't=100'], cap.io)).toBe(3);
    expect(cap.lines.join('')).toContain('ab-stokes-einstein: VIOLATED');
  });

  it('reports a CHECKED violation by naming the inequality', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--at', 'theta0=0.9'], cap.io);
    expect(code).toBe(3);
    const text = cap.lines.join('');
    expect(text).toMatch(/ab-pendulum-linear: VIOLATED/);
    expect(text).toMatch(/violated: theta0 <= 0\.5/);
  });

  it("an unsupplied coordinate is 'unknown', never valid and never violated", async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--at', 'theta0=0.2'], cap.io);
    expect(code).toBe(0);
    const text = cap.lines.join('');
    // ab-chain-wave is constrained on `qa`, which the point never supplied.
    expect(text).toMatch(/ab-chain-wave: unknown/);
    expect(text).toMatch(/unchecked \(no value supplied\): qa < 1/);
    expect(text).not.toMatch(/ab-chain-wave: valid/);
    expect(text).not.toMatch(/ab-chain-wave: VIOLATED/);
  });

  it('marks a regime with no inequality as VACUOUS rather than a pass', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--at', 'theta0=0.2'], cap.io);
    expect(code).toBe(0);
    expect(cap.lines.join('')).toMatch(/model-spring: no machine condition evaluated \(VACUOUS/);
  });

  it('refuses to synthesize a box when no --at point is given', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators'], cap.io);
    expect(code).toBe(0);
    const text = cap.lines.join('');
    expect(text).toMatch(/Uncovered regions: no box stated/);
    expect(text).toMatch(/every inequality is UNCHECKED, which is not a pass/);
  });

  it('a missing family is a missing argument → exit 2', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime'], cap.io)).toBe(2);
    expect(cap.lines.join('')).toMatch(/a name is required/);
  });

  it('an extra positional is a usage error → exit 2', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime', 'oscillators', 'waves'], cap.io)).toBe(2);
    expect(cap.lines.join('')).toMatch(/unexpected argument/);
  });

  it('an unknown family → exit 1', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'nope'], cap.io);
    expect(code).toBe(1);
    expect(cap.lines.join('')).toMatch(/unknown family 'nope'/);
  });

  it('a non-finite --at value → exit 1', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime', 'oscillators', '--at', 'theta0=abc'], cap.io)).toBe(1);
  });

  it('an --at token with no = is a malformed invocation → exit 2 (a bad value is 1)', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime', 'oscillators', '--at', 'theta0'], cap.io)).toBe(2);
  });

  it('an unknown flag is rejected by the parser → exit 2', async () => {
    const cap = captureMerged();
    expect(await runCli(['regime', 'oscillators', '--bogus'], cap.io)).toBe(2);
  });

  it('--json emits the confront-shaped envelope with the tri-state preserved', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--at', 'theta0=0.9', '--json'], cap.io);
    expect(code).toBe(3);
    const parsed = JSON.parse(cap.lines.join(''));
    expect(parsed.command).toBe('regime');
    expect(typeof parsed.epistemics).toBe('string');
    expect(parsed.options).toEqual({ family: 'oscillators', at: { theta0: 0.9 }, assume: [], deny: [] });
    const byId = new Map<string, { ok: unknown; vacuous: boolean }>(
      parsed.result.records.map((r: { id: string }) => [r.id, r] as const),
    );
    expect(byId.get('ab-pendulum-linear')!.ok).toBe(false);
    expect(byId.get('ab-chain-wave')!.ok).toBe('unknown');
    expect(byId.get('model-spring')!.vacuous).toBe(true);
    expect(parsed.result.uncovered.boxStated).toBe(true);
  });

  it('--json with no point reports uncovered as null, not an empty list', async () => {
    const cap = captureMerged();
    const code = await runCli(['regime', 'oscillators', '--json'], cap.io);
    expect(code).toBe(0);
    expect(JSON.parse(cap.lines.join('')).result.uncovered).toBe(null);
  });

  it('`upt help regime` prints the command help', async () => {
    const cap = captureMerged();
    expect(await runCli(['help', 'regime'], cap.io)).toBe(0);
    expect(cap.lines.join('')).toMatch(/upt regime <family>/);
  });
});

describe('period predictions within an overlap', () => {
  async function compare(...args: string[]) {
    const cap = captureMerged();
    const status = await runCli(['regime', 'oscillators', '--compare=pendulum-period', ...args, '--json'], cap.io);
    const { result } = JSON.parse(cap.lines.join(''));
    return { status, result };
  }
  it('separates an accuracy request from interval overlap and the model budget', async () => {
    const base = ['--at', 'theta0=0.2', '--periods=1'];
    const ok = await compare(...base, '--tolerance=0.003');
    const strict = await compare(...base, '--tolerance=0.002');
    expect(ok.status).toBe(0);
    expect(strict.status).toBe(0);
    expect(ok.result.overlaps).toEqual(strict.result.overlaps);
    expect(ok.result.comparison).toMatchObject({ overlap: 'nested', kind: 'agree', unit: 'T0', linear: 1 });
    expect(strict.result.comparison).toMatchObject({ kind: 'disagree', withinBridgeBudget: true });
    expect(strict.result.comparison.pendulum).toBeCloseTo(1.00250574, 7);
    expect(strict.result.comparison.difference).toBeCloseTo(0.00250574, 7);
  });
  it('requires an admissible point, horizon, premises and tolerance', async () => {
    const base = ['--at', 'theta0=0.5', '--tolerance=0.02'];
    expect((await compare(...base)).result.comparison.kind).toBe('unresolved');
    expect((await compare('--periods=1', '--tolerance=0.01')).result.comparison.kind).toBe('unresolved');
    expect((await compare('--at', 'theta0=0.2', '--periods=1')).result.comparison.kind).toBe('unresolved');
    expect((await compare(...base, '--periods=16')).result.comparison.kind).toBe('outside-horizon');
    expect((await compare(...base, '--periods=1', '--deny', 'period')).result.comparison.kind).toBe('unresolved');
    const denied = await compare(...base, '--periods=1', '--deny', 'release from rest');
    expect(denied.result.comparison.kind).toBe('unresolved');
    expect(denied.result.unmatchedDeclarations).toEqual([]);
    const outside = await compare('--at', 'theta0=0.51', '--periods=1', '--tolerance=1');
    expect(outside.status).toBe(3);
    expect(outside.result.comparison.kind).toBe('outside-domain');
  });
  it('rejects dimensional angles and malformed controls, and leaves the default schema alone', async () => {
    for (const extra of [['--compare=pendulum-period', '--at', 'theta0=0.2m'], ['--tolerance=0.03'],
      ['--compare=pendulum-period', '--periods=Infinity'], ['--compare=pendulum-period', '--tolerance=-0.1']]) {
      const cap = captureMerged();
      expect(await runCli(['regime', 'oscillators', ...extra], cap.io)).not.toBe(0);
    }
    const cap = captureMerged();
    await runCli(['regime', 'oscillators', '--at', 'theta0=0.2', '--json'], cap.io);
    expect(JSON.parse(cap.lines.join('')).result).not.toHaveProperty('comparison');
  });
});
