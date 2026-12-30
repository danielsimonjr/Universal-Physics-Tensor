/**
 * Fail when a release tag's version is not package.json's version.
 *
 * A tag `v0.48.0` may publish only when package.json says `0.48.0`.
 * The 2026-10-01 library-API dogfood found npm `0.47.1` contents that were not
 * this tree at the same version string. The publish workflow publishes the
 * tagged commit, and this guard refuses a tag that does not name that
 * commit's package.json version (including a workflow_dispatch from a branch).
 *
 * Usage: node scripts/publish-version-guard.mjs <tag>
 *   <tag> is `vX.Y.Z` or `refs/tags/vX.Y.Z`.
 * Exit 0 on a match, 1 otherwise.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Remove the optional Git tag path and the required v prefix, or return null for an invalid tag.
 * @param {string} tag
 * @returns {string | null}
 */
export function versionFromTag(tag) {
  if (typeof tag !== 'string' || tag.length < 2) return null;
  const name = tag.startsWith('refs/tags/') ? tag.slice('refs/tags/'.length) : tag;
  if (!name.startsWith('v') || name.length < 2) return null;
  return name.slice(1);
}

/**
 * Compare the release tag with the package version and explain any mismatch.
 * @param {string} tag
 * @param {string} packageVersion
 * @returns {{ ok: boolean, message: string }}
 */
export function assertTagMatchesPackageVersion(tag, packageVersion) {
  const fromTag = versionFromTag(tag);
  if (fromTag === null) {
    return {
      ok: false,
      message: `ref ${JSON.stringify(tag)} is not a v* tag, so there is no version to compare with package.json ${packageVersion}`,
    };
  }
  if (fromTag !== packageVersion) {
    return {
      ok: false,
      message: `tag version ${fromTag} does not equal package.json version ${packageVersion}`,
    };
  }
  return {
    ok: true,
    message: `tag v${fromTag} matches package.json ${packageVersion}`,
  };
}

function main() {
  const tag = process.argv[2] ?? '';
  const packageVersion = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
  ).version;
  const result = assertTagMatchesPackageVersion(tag, packageVersion);
  if (!result.ok) {
    console.error(result.message);
    process.exit(1);
  }
  console.log(result.message);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
