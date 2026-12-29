/**
 * The GitHub workflows, read as data.
 *
 * Each rule below names the defect it keeps out:
 * - publish.yml once ran the full suite twice (`bun run test`, then `npm publish` →
 *   `prepublishOnly` → `validate` → `npm test`). One run, through `prepublishOnly`, which is the
 *   packaging gate TOOLS.md names.
 * - ci.yml's test job once compiled src three times (`build`, `typecheck`'s `tsc --noEmit`, then
 *   `test`'s `pretest`) and ran the probe suite twice (`test`, then `test:probe-coverage`). The
 *   job compiles src once, typechecks the tests project once, and runs vitest once with coverage,
 *   whose thresholds in vitest.config.ts are the probe gate.
 * - Third-party actions are pinned to a commit, not a movable tag, the way setup-bun already was.
 * - The nightly long-tests job sets GL4_LONG, which the long numerical tests read.
 * - The code-docs ratchet runs on pushes to master as well as on pull requests, so a direct push
 *   (the recorded workflow for local work) does not bypass it.
 */
import { readFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';
import { describe, expect, it } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

interface Step {
  readonly name?: string;
  readonly uses?: string;
  readonly run?: string;
  readonly env?: Record<string, string>;
  readonly if?: string;
}
interface Job {
  readonly uses?: string;
  readonly needs?: readonly string[];
  readonly if?: string;
  readonly steps: readonly Step[];
}
interface Workflow {
  readonly jobs: Record<string, Job>;
}

const read = (name: string): Workflow =>
  load(readFileSync(resolve(root, '.github/workflows', name), 'utf8')) as Workflow;

const ci = read('ci.yml');
const publish = read('publish.yml');
const docs = read('docs-only.yml');
const steps = (wf: Workflow): Step[] => Object.values(wf.jobs).flatMap((j) => j.steps ?? []);
const runs = (job: Job): string[] => (job.steps ?? []).map((s) => s.run ?? '').filter((r) => r !== '');

describe('publish.yml runs the suite once', () => {
  it('has no explicit test step: prepublishOnly (validate) is the one run', () => {
    const explicit = runs(publish.jobs.publish!).filter((r) => /\b(bun run test|npm test|vitest)\b/.test(r));
    expect(explicit).toEqual([]);
  });

  it('still demands the peers on the one run that happens inside npm publish', () => {
    const pub = publish.jobs.publish!.steps.find((s) => /npm publish/.test(s.run ?? ''));
    expect(pub).toBeDefined();
    expect(pub!.env?.UPT_REQUIRE_PEERS).toBe('1');
  });

  it('cites the persona-session record under its current path', () => {
    const text = readFileSync(resolve(root, '.github/workflows/publish.yml'), 'utf8');
    expect(text).not.toMatch(/docs\/dogfood\//);
    expect(text).toMatch(/docs\/persona-sessions\/2026-10-01-library-api\.md/);
  });
});

describe('ci.yml test job compiles once and runs the probe suite once', () => {
  const job = ci.jobs.test!;
  it('builds, typechecks only the tests project, and runs vitest directly with coverage', () => {
    const r = runs(job);
    expect(r).toContain('bun run build');
    expect(r).toContain('bun run typecheck:tests');
    expect(r.filter((x) => /\btsc\b|bun run typecheck$/.test(x))).toEqual([]);
    expect(r.filter((x) => /test:probe-coverage/.test(x))).toEqual([]);
    const suite = r.filter((x) => /vitest run/.test(x));
    expect(suite).toHaveLength(1);
    expect(suite[0]).toMatch(/--coverage/);
    // `bun run test` would re-enter `pretest` (tsc) and compile src a second time.
    expect(r.filter((x) => /^bun run test$/.test(x))).toEqual([]);
  });
});

describe('ci.yml and publish.yml pin third-party actions to a commit', () => {
  it('every `uses:` names a 40-hex commit and a version comment', () => {
    const text = (name: string) => readFileSync(resolve(root, '.github/workflows', name), 'utf8');
    for (const name of ['ci.yml', 'publish.yml', 'docs-only.yml']) {
      const uses = [...text(name).matchAll(/^\s*(?:- )?uses:\s*(\S+)(.*)$/gm)];
      expect(uses.length).toBeGreaterThan(0);
      for (const [, ref, rest] of uses) {
        if (ref === './.github/workflows/docs-only.yml') continue;
        expect(ref, `${name}: ${ref}`).toMatch(/^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/);
        expect(rest, `${name}: ${ref} needs a "# vX.Y.Z" comment`).toMatch(/#\s*v\d/);
      }
    }
  });

  it('every job that installs with Bun restores Bun\'s install cache first', () => {
    for (const [name, job] of Object.entries({ ...ci.jobs, ...publish.jobs, ...docs.jobs })) {
      if (job.uses) continue;
      const installs = job.steps.findIndex((s) => /bun install/.test(s.run ?? ''));
      if (installs === -1) continue;
      const cache = job.steps.findIndex((s) => /^actions\/cache@/.test(s.uses ?? ''));
      expect(cache, `${name}: a cache step before bun install`).toBeGreaterThanOrEqual(0);
      expect(cache, `${name}: cache precedes install`).toBeLessThan(installs);
    }
  });
});

describe('ci.yml long-tests job', () => {
  it('sets GL4_LONG on the suite run, and the long numerical tests read that variable', () => {
    const suite = ci.jobs['long-tests']!.steps.find((s) => /vitest|bun run test/.test(s.run ?? ''));
    expect(suite?.env?.GL4_LONG).toBe('1');
    for (const file of ['tests/numerical/conserved-charge-mercury.test.ts', 'tests/numerical/gl4-integrator.test.ts']) {
      expect(readFileSync(resolve(root, file), 'utf8'), file).toMatch(/gl4LongScope|GL4_LONG/);
    }
  });
});

describe('ci.yml docs-fresh job', () => {
  it('runs api-reference --check after the CLI reference and before public-tsdoc-gaps', () => {
    const r = runs(ci.jobs['docs-fresh']!);
    const cli = r.findIndex((line) => /cli-reference\.ts --check/.test(line));
    const api = r.findIndex((line) => /api-reference\.ts --check/.test(line));
    const gaps = r.findIndex((line) => /public-tsdoc-gaps\.ts --check/.test(line));
    expect(cli, 'CLI reference --check step').toBeGreaterThanOrEqual(0);
    expect(api, 'api-reference --check step').toBeGreaterThan(cli);
    expect(gaps, 'public-tsdoc-gaps --check step').toBeGreaterThan(api);
  });
});

describe('ci.yml code-docs ratchet', () => {
  it('runs on a push to master as well as on a pull request', () => {
    const job = ci.jobs['code-docs-ratchet']!;
    expect(job.if).toMatch(/pull_request/);
    expect(job.if).toMatch(/push/);
    const check = job.steps.find((s) => /code-docs-ratchet\/check\.ts/.test(s.run ?? ''));
    expect(check?.run).toMatch(/github\.event\.before/);
  });
});

describe('ci.yml architecture-docs claims job', () => {
  const text = readFileSync(resolve(root, '.github/workflows/ci.yml'), 'utf8');
  const jobText = (): string => text.slice(text.indexOf('  architecture-docs-claims:'), text.indexOf('  paths-touched:'));

  it('runs `repo-tools check` on the architecture documents', () => {
    const job = ci.jobs['architecture-docs-claims'];
    expect(job, 'the job exists').toBeDefined();
    const check = job!.steps.find((s) => /^repo-tools check /.test(s.run ?? ''));
    expect(check?.run?.trim()).toBe('repo-tools check . --docs=docs/architecture');
  });

  it('is not a required check: its name says so, it is a job of its own, and nothing waits on it', () => {
    expect(jobText()).toMatch(/name: architecture-docs claims \(non-required\)/);
    expect(jobText()).not.toMatch(/continue-on-error/);
    for (const [name, job] of Object.entries(ci.jobs)) {
      expect(JSON.stringify(job), `${name} must not need the job`).not.toMatch(/"needs":.*architecture-docs-claims/);
    }
  });

  it('runs on a pull request and on a push to master, like the code-docs ratchet', () => {
    const job = ci.jobs['architecture-docs-claims']!;
    expect(job.if).toMatch(/pull_request/);
    expect(job.if).toMatch(/push/);
    expect(job.if).toMatch(/refs\/heads\/master/);
  });

  it('pins repo-tools to one exact version and runs on Node 22', () => {
    const version = /REPO_TOOLS_VERSION:\s*'?(\d+\.\d+\.\d+)'?/.exec(jobText());
    expect(version, 'an exact x.y.z version in the job env').not.toBeNull();
    const install = ci.jobs['architecture-docs-claims']!.steps.find((s) => /repo-tools@/.test(s.run ?? ''));
    expect(install?.run).toMatch(/npm install --global @danielsimonjr\/repo-tools@\$\{?REPO_TOOLS_VERSION\}?\s*$/);
    expect(jobText()).toMatch(/node-version: 22/);
  });
});

/** A `repo-tools map` dump starts with this marker, which opts the file out of `repo-tools check`. */
const MAP_DUMP_MARKER = '<!-- repo-map:no-verification -->';

function isRepoToolsMapDump(text: string): boolean {
  const trimmed = text.trimStart();
  return trimmed.startsWith(MAP_DUMP_MARKER);
}

function isHandAuthoredInventory(text: string): boolean {
  return (
    !isRepoToolsMapDump(text) &&
    text.includes('## The two orphans') &&
    text.includes('## Verification') &&
    /^\| totalSourceFiles \| \d+ \|/m.test(text)
  );
}

function isHandAuthoredDuplicates(text: string): boolean {
  return (
    !isRepoToolsMapDump(text) &&
    text.includes('## Verification') &&
    /^\| totalExports \| \d+ \|/m.test(text) &&
    /^\| totalReExports \| \d+ \|/m.test(text)
  );
}

function mapOutClobbersArchitectureDocs(out: string): boolean {
  const n = out.replace(/\\/g, '/').replace(/\/+$/, '');
  return n === 'docs/architecture' || n.startsWith('docs/architecture/');
}

describe('architecture census documents are hand-authored, not repo-tools map dumps', () => {
  const inventory = readFileSync(resolve(root, 'docs/architecture/FILE_INVENTORY.md'), 'utf8');
  const duplicates = readFileSync(resolve(root, 'docs/architecture/duplicate-symbols.md'), 'utf8');

  it('CONTROL: a repo-tools map dump header is rejected', () => {
    const dump =
      '<!-- repo-map:no-verification -->\n<!-- GENERATED FILE -- do not edit by hand.\n     Regenerate with `repo-tools map`. -->\n';
    expect(isRepoToolsMapDump(dump)).toBe(true);
    expect(isHandAuthoredInventory(dump)).toBe(false);
    expect(isHandAuthoredDuplicates(dump)).toBe(false);
    expect(mapOutClobbersArchitectureDocs('docs/architecture')).toBe(true);
    expect(mapOutClobbersArchitectureDocs('docs/architecture/')).toBe(true);
  });

  it('FILE_INVENTORY.md is the gated census, not a map dump', () => {
    expect(isHandAuthoredInventory(inventory)).toBe(true);
  });

  it('duplicate-symbols.md is the gated triage, not a map dump', () => {
    expect(isHandAuthoredDuplicates(duplicates)).toBe(true);
  });

  it('repo-tools map writes outside docs/architecture', () => {
    const cfg = JSON.parse(readFileSync(resolve(root, 'repo-tools.config.json'), 'utf8')) as {
      map?: { out?: string };
    };
    expect(cfg.map?.out, 'map.out must be set so a bare `repo-tools map .` cannot clobber the census').toEqual(
      expect.any(String),
    );
    expect(mapOutClobbersArchitectureDocs(cfg.map!.out!)).toBe(false);
  });
});

describe('no workflow runs the suite through `bun run test` twice', () => {
  it('each job runs at most one suite', () => {
    for (const [name, job] of Object.entries({ ...ci.jobs, ...publish.jobs, ...docs.jobs })) {
      const suites = runs(job).filter((r) => /\bvitest run\b|\bbun run test\b|\bnpm test\b/.test(r));
      expect(suites.length, `${name}: ${suites.join(' | ')}`).toBeLessThanOrEqual(1);
    }
    expect(steps(ci).length).toBeGreaterThan(0);
  });
});


describe('the docs-only fast track', () => {
  it('gates both required statuses on the focused suite and preserves full CI otherwise', () => {
    const fast = ci.jobs['docs-fast-track'];
    expect(fast?.uses).toBe('./.github/workflows/docs-only.yml');
    expect(fast?.if).toContain("needs.paths-touched.outputs.docs_only == 'true'");
    for (const name of ['test', 'quality']) {
      const job = ci.jobs[name]!;
      expect(job.needs).toContain('docs-fast-track');
      expect(job.if).toContain('always()');
      expect(job.steps[0].env?.DOCS_RESULT).toBe('${{ needs.docs-fast-track.result }}');
      expect(job.steps[0].run).toContain('test "$DOCS_RESULT" = success');
      for (const step of job.steps.slice(1)) expect(step.if).toBe("needs.paths-touched.outputs.docs_only != 'true'");
    }
    expect(ci.jobs['docs-fresh']!.if).toBeUndefined();
    expect(runs(ci.jobs.lean!).join(' ')).toContain('"$LEAN_TOUCHED" != "false"');
    expect(runs(ci.jobs['long-tests']!).join(' ')).toContain('outputs.numerical }}" != "false"');
    const quick = read('docs-only.yml');
    const focused = runs(quick.jobs.check!).join(' ');
    for (const check of [
      'tools/docs-integrity', 'tools/file-inventory-zones', 'dimensional/metric-semver', 'dimensional/quantity-default-unit',
      'bridges/spec-vs-index', 'bridges/tensor-index', 'bridges/catalog-filing-ledger',
      'atlas/link-prediction', 'atlas/hybrid-retrieval', 'internal/no-raw-nul',
    ]) expect(focused).toContain('tests/' + check + '.test.ts');
  });

  it.skipIf(process.platform === 'win32')('classifies the complete Git diff, including deleted paths and both sides of moves', () => {
    const script = ci.jobs['paths-touched']!.steps.find(step => step.run?.includes('GITHUB_OUTPUT'))!.run!;
    const cwd = mkdtempSync(resolve(tmpdir(), 'upt-doc-paths-'));
    const git = (...args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
    const commit = () => {
      git('add', '-A');
      git('-c', 'user.name=Test', '-c', 'user.email=fixture@localhost', 'commit', '-qm', 'fixture');
      return git('rev-parse', 'HEAD');
    };
    const classify = (base: string, event = 'pull_request') => {
      const out = resolve(cwd, '.git', 'output');
      writeFileSync(out, '');
      execFileSync('bash', ['-e', '-c', script], { cwd, env: {
        ...process.env, EVENT: event, BASE_SHA: base, HEAD_SHA: git('rev-parse', 'HEAD'),
        BEFORE: base, GITHUB_OUTPUT: out, RUNNER_TEMP: resolve(cwd, '.git'),
      } });
      return Object.fromEntries(readFileSync(out, 'utf8').trim().split('\n').map(line => line.split('=')));
    };
    try {
      git('init', '-q');
      mkdirSync(resolve(cwd, 'docs'));
      mkdirSync(resolve(cwd, 'src/numerical'), { recursive: true });
      writeFileSync(resolve(cwd, 'src/numerical/model.ts'), 'model');
      writeFileSync(resolve(cwd, 'docs/old.md'), 'old');
      const base = commit();
      rmSync(resolve(cwd, 'docs/old.md'));
      writeFileSync(resolve(cwd, 'docs/one file.md'), 'one');
      const docs = commit();
      for (const event of ['pull_request', 'push']) {
        expect(classify(base, event)).toEqual({ docs_only: 'true', lean: 'false', numerical: 'false' });
      }
      expect(classify(docs).docs_only).toBe('false');
      expect(classify('0'.repeat(40), 'push')).toMatchObject({ docs_only: 'false', lean: 'true' });
      git('mv', 'src/numerical/model.ts', 'docs/model.ts');
      const moved = commit();
      expect(classify(docs)).toMatchObject({ docs_only: 'false', numerical: 'true' });
      writeFileSync(resolve(cwd, 'docs/path\nwith-newline.md'), 'newline');
      const unusual = commit();
      expect(classify(moved).docs_only).toBe('true');
      writeFileSync(resolve(cwd, 'lean.lean'), '-- new');
      commit();
      expect(classify(moved)).toMatchObject({ docs_only: 'false', lean: 'true' });
      expect(classify(unusual).docs_only).toBe('false');
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
});
