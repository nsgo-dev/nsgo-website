// Serves nsgo's benchmark results, read from its repository's clone and
// checked against the contract, as virtual:nsgo-website/benchmarks.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { desktopIds, parseResults, type DesktopId, type Results } from './benchmark-results';

/** The results' folder in nsgo's repository. */
export const BENCHMARK_DIR = 'benchmark/results';

const MODULE = 'virtual:nsgo-website/benchmarks';

/** repoDir is nsgo's checkout on disk. */
export function benchmarksPlugin(repoDir: string): Plugin {
  const dir = path.join(repoDir, BENCHMARK_DIR);
  return {
    name: 'nsgo-website:benchmarks',
    resolveId(id) {
      if (id === MODULE) return `\0${MODULE}`;
    },
    load(id) {
      if (id !== `\0${MODULE}`) return;
      const all: Partial<Record<DesktopId, Results>> = {};
      for (const os of desktopIds) {
        const file = path.join(dir, `${os}.json`);
        if (!existsSync(file)) continue;
        this.addWatchFile(file);
        const { results, unknown } = parseResults(os, JSON.parse(readFileSync(file, 'utf8')));
        if (unknown.length) this.warn(`${os}.json: left out ${unknown.join(', ')}, which the Benchmarks page does not know yet`);
        all[os] = results;
      }
      if (!Object.keys(all).length) throw new Error(`nsgo-website: no benchmark results in ${dir}`);
      return { code: `export const results = ${JSON.stringify(all)};`, map: { mappings: '' } };
    },
  };
}
