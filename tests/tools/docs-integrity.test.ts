/** Offline checks for the documentation-only workflow. No build or Git index required. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '../..');
const docs = join(root, 'docs');
const audit = join(docs, 'archive/audit');

/** Keep the line numbers and heading text. A short run cannot end a longer fence. */
function* prose(text: string) {
  let fence: string | undefined;
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      if (marker?.startsWith(fence) && line.trim() === marker) fence = undefined;
    } else if (marker) {
      fence = marker;
    } else {
      yield { line, number: index + 1 };
    }
  }
}

/** GitHub-style heading slugs in these guides, including numbered duplicates and explicit anchors. */
const anchors = new Map<string, Set<string>>();
function anchorExists(path: string, fragment: string): boolean {
  let ids = anchors.get(path);
  if (!ids) {
    ids = new Set();
    for (const { line } of prose(readFileSync(path, 'utf8'))) {
      for (const m of line.matchAll(/<a\s+(?:name|id)=["']([^"']+)["']/gi)) ids.add(m[1]!);
      if (!/^#{1,6}\s/.test(line)) continue;
      const slug = line.replace(/^#+\s+|\s+#+$/g, '').trim().toLowerCase()
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');
      let id = slug;
      for (let n = 1; ids.has(id); n++) id = slug + '-' + n;
      ids.add(id);
    }
    anchors.set(path, ids);
  }
  return ids.has(fragment);
}

function* localLinks(file: string, text: string) {
  // Mask whole code spans, including wrapped lines. Blanks retain line numbers
  // and prevent the text on opposite sides from forming a spurious link.
  const lines: string[] = [];
  for (const { line, number } of prose(text)) lines[number - 1] = line;
  const masked = lines.join('\n').split('\n\n').map(block =>
    block.replace(/(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g, code => code.replace(/[^\n]/g, ' ')),
  ).join('\n\n');
  for (const [index, plain] of masked.split('\n').entries()) {
    for (const m of plain.matchAll(/(?:\]\(\s*|^\s*\[[^\]]+\]:\s*)(?:<([^>]+)>|((?:[^\s()]|\([^()]*\))+))/g)) {
      const raw = m[1] ?? m[2]!;
      if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(raw)) continue;
      const [path, hash] = raw.split('#');
      const target = decodeURIComponent(path!.split('?')[0]!);
      const dest = target.startsWith('/') ? resolve(root, '.' + target) : target ? resolve(dirname(file), target) : file;
      const location = relative(root, dest);
      const inside = location !== '..' && !location.startsWith('..' + sep);
      const ok = inside && existsSync(dest) && (!hash || !dest.endsWith('.md') || anchorExists(dest, decodeURIComponent(hash)));
      yield { dest, ok, where: relative(root, file) + ':' + (index + 1) + ' → ' + raw };
    }
  }
}

function fingerprint(data: Buffer) {
  return { bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') };
}

describe('documentation integrity', () => {
  it('resolves local file links and Markdown fragments across the docs tree', () => {
    const seen = new Set<string>();
    const missing: string[] = [];
    for (const name of readdirSync(docs, { recursive: true, encoding: 'utf8' })) {
      if (!name.endsWith('.md')) continue;
      const file = join(docs, name);
      for (const link of localLinks(file, readFileSync(file, 'utf8'))) {
        seen.add(link.dest);
        if (!link.ok) missing.push(link.where);
      }
    }
    expect(seen.has(join(docs, 'archive/README.md'))).toBe(true);
    expect(seen.has(join(audit, 'audit-manifest.json'))).toBe(true);
    expect(missing).toEqual([]);
  });

  it('detects a broken path and anchor while ignoring code examples and external URLs', () => {
    const lines = [
      '````md', '[example](broken)', '```', '[example](broken)', '````',
      '~~~', '[example](broken)', '~~~',
      '`wrapped', '[example](broken)`',
      '``[example](broken)`` [external](https://example.org/)',
      '[`readme`](README.md) [miss](gone.md) [section](README.md#no-such-section)',
      '[archive]: archive/README.md',
    ];
    const result = [...localLinks(join(docs, 'README.md'), lines.join('\n'))];
    expect(result.map(link => link.ok)).toEqual([true, false, false, true]);
  });

  it('matches the archived CLI audit manifest byte counts and SHA-256 digests', () => {
    // These are the original artifacts. Verify the inventory itself before trusting its entries.
    const manifest = readFileSync(join(audit, 'audit-manifest.json'));
    expect(fingerprint(manifest).sha256).toBe('047224c42e4e41d696691cbb9b775bb8ff47122a82e8a715df5b3d961a7fdc9a');
    const bundle = readFileSync(join(audit, 'Universal_Physics_Tensor_CLI_Audit_Bundle.zip'));
    expect(fingerprint(bundle).sha256).toBe('5f1571f1637def131bc5aaabf7ceaf4c5c78dd1f0650b4de72d266a2fc7f38dd');
    const { files } = JSON.parse(manifest.toString('utf8'));
    expect(Object.keys(files)).toContain('upt-cli-session.jsonl');
    for (const [name, expected] of Object.entries(files)) {
      expect(basename(name)).toBe(name);
      const bytes = readFileSync(join(audit, name));
      expect(fingerprint(bytes), name).toEqual(expected);
      const altered = Buffer.from(bytes);
      altered[0] = altered[0]! ^ 1;
      expect(fingerprint(altered), name).not.toEqual(expected);
    }
  });
});
