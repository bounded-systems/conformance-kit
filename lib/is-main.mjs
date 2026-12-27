// lib/is-main — the CLI guard every gate and generator bin uses, in one place
// instead of pasted into each file. argv[1] can be an npm bin symlink, or hold
// characters a URL escapes, so compare the real path of the started file with
// this module's own path rather than the string `import.meta.url`.
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { basename } from "node:path";

/**
 * Whether the calling module was started directly (as a CLI), not merely
 * imported (e.g. by a test).
 *
 * @param {string} moduleUrl - the caller's `import.meta.url`.
 * @param {string | undefined} argvPath - the caller's `process.argv[1]`.
 * @param {(p: string) => string} [realpath] - injectable for testing.
 * @returns {boolean}
 * @throws Error when argvPath cannot be resolved and names this command
 *   (this file, or a `ck-*` bin). Any other unresolvable path is an import,
 *   not main.
 */
export function isMain(moduleUrl, argvPath, realpath = realpathSync) {
  if (!argvPath) return false;
  try {
    return fileURLToPath(moduleUrl) === realpath(argvPath);
  } catch (e) {
    const base = basename(argvPath);
    if (base === basename(fileURLToPath(moduleUrl)) || base.startsWith("ck-")) {
      throw new Error(`cannot resolve the started script ${argvPath}: ${e.message}`);
    }
    return false;
  }
}
