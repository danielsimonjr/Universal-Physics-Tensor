/**
 * The matcher of the model-name guard: it finds a model name, or a model server port, in the text
 * of a source file. It matches shapes, not a list of families, so a new family is found too.
 *
 * Scope: the guard reads `src/`, `scripts/` and `tools/`. Tests, fixtures and docs are out of the
 * scan: they record which models produced a result, and that record is evidence.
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

/** The source files (`.ts`, `.mjs`, `.js`, `.cjs`) below each root. `node_modules` and `dist` are not source. */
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
      else if (/\.(?:ts|mjs|js|cjs)$/.test(name)) out.push(p);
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
