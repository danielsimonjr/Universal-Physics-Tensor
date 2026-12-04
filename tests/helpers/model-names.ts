/**
 * The matcher of the model-name guard: it finds a model name, or a model server port, in the text
 * of a source file. It matches shapes, not a list of families, so a new family is found too.
 *
 * Scope: the guard reads every top-level folder of the package and every top-level source file,
 * except the folders that its caller names as excluded (tests and docs record which models produced
 * a result, and that record is evidence) and the folders whose name starts with a dot. No list
 * of code folders exists, so a new code folder is read from the day it appears.
 *
 * @module tests/helpers/model-names
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * The shapes of a model name.
 *
 * The first shape is an Ollama `name:tag`. The name is lower case, the tag holds a digit and a
 * letter, and a scheme or a host before a port is not a name. A tag with no letter is a line
 * number (`tensor.ts:48-58`), a ratio (`phase:0.1`) or a dash length (`dasharray:4 3`): no model tag.
 */
export const SHAPES: readonly RegExp[] = [
  /(?<![/\w.-])(?!https?:|localhost:|file:|node:|bun:|data:)[a-z][a-z0-9._-]*:(?=[a-z0-9._-]*\d)(?=[a-z0-9._-]*[a-z])[a-z0-9._-]+/g,
  // A hosted model name: o1, o3-mini, gpt-..., gemini-..., claude-...
  /\bo\d+(?:-[a-z]+)?\b/gi,
  /\b(?:gpt|gemini|claude)-[a-z0-9]/gi,
  // The port of a local model server. A hex digest can hold the digits 11434, so the port needs its colon.
  /:11434\b/g,
];

/** One hit that the guard accepts, with the reason. `text` is the longest text that may stand on the line. */
export interface Allow {
  /** The path from the repository root, with `/` separators. */
  readonly file: string;
  /** A hit that lies inside this text, on a line that holds this text, is accepted. */
  readonly text: string;
  readonly reason: string;
}

/**
 * Every model name in `text`: a match of a shape, or an exact value in `values` (the model names
 * and the server addresses of the shipped models file). Returns the matched strings.
 */
export function modelNameHits(text: string, values: readonly string[] = []): string[] {
  const hits: string[] = [];
  for (const shape of SHAPES) {
    for (const m of text.matchAll(shape)) hits.push(m[0]);
  }
  for (const v of values) {
    if (v !== '' && text.includes(v)) hits.push(v);
  }
  return hits;
}

/** A source file: `.ts`, `.mts`, `.cts`, `.js`, `.mjs` or `.cjs`. */
const SOURCE_FILE = /\.[cm]?[jt]s$/;

/** The source files (`.ts`, `.mts`, `.cts`, `.js`, `.mjs`, `.cjs`) below each root. `node_modules` and `dist` are not source. */
export function sourceFiles(roots: readonly string[]): string[] {
  const out: string[] = [];
  const walk = (dir: string): void => {
    let names: string[];
    try {
      names = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of names) {
      if (name === 'node_modules' || name === 'dist') continue;
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (SOURCE_FILE.test(name)) out.push(p);
    }
  };
  roots.forEach(walk);
  return out;
}

/** `file:line: text` for each line of each file that holds a hit that no allow entry accepts. */
export function scan(files: readonly string[], values: readonly string[], root: string, allow: readonly Allow[] = []): string[] {
  const found: string[] = [];
  for (const file of files) {
    const path = relative(root, file).split('\\').join('/');
    const accepted = allow.filter((a) => a.file === path);
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      const open = modelNameHits(line, values).filter(
        (hit) => !accepted.some((a) => line.includes(a.text) && a.text.includes(hit)),
      );
      if (open.length > 0) found.push(`${path}:${i + 1}: ${line.trim()}`);
    });
  }
  return found;
}

/** What the guard reads of a package, and what must hold for the read to count. */
export interface PackageGuard {
  /** Top-level folders that the guard does not read, each with the reason. A folder whose name starts with a dot is never read. */
  readonly excluded: Readonly<Record<string, string>>;
  /** Top-level folders that must exist, must be read, and must hold at least one source file. */
  readonly required: readonly string[];
  /** The least number of source files that the scan must read. */
  readonly floor: number;
}

/** The top-level folders of `root` that the guard reads: all but the excluded ones and the dot folders. */
function guardedFolders(root: string, excluded: readonly string[]): string[] {
  return readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && !excluded.includes(e.name))
    .map((e) => e.name)
    .sort();
}

/** The source files at the top level of `root`, not below a folder. */
function topLevelSourceFiles(root: string): string[] {
  return readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isFile() && SOURCE_FILE.test(e.name))
    .map((e) => join(root, e.name));
}

/**
 * Scan a package for model names. The scan reads every top-level folder of `root` that `guard`
 * does not exclude, and every top-level source file. Returns the problems; an empty list is a pass.
 * A problem is a `file:line: text` hit that no allow entry accepts, a required root that is
 * missing, excluded or empty of source files, or a file count below the floor.
 */
export function scanPackage(
  root: string,
  guard: PackageGuard,
  values: readonly string[],
  allow: readonly Allow[] = [],
): string[] {
  const problems: string[] = [];
  const folders = guardedFolders(root, Object.keys(guard.excluded));
  for (const name of guard.required) {
    if (!folders.includes(name)) {
      problems.push(`required root ${name}/ is not scanned: it is missing, not a folder, or excluded`);
    } else if (sourceFiles([join(root, name)]).length === 0) {
      problems.push(`required root ${name}/ holds no source file`);
    }
  }
  const files = [...topLevelSourceFiles(root), ...sourceFiles(folders.map((f) => join(root, f)))];
  if (files.length < guard.floor) {
    problems.push(`the scan read ${files.length} source files, below the floor of ${guard.floor}`);
  }
  problems.push(...scan(files, values, root, allow));
  return problems;
}
