// Builds an app for the web with the nsgo tool and puts its site in a
// folder of public/, its wasm compressed.
//
// The tool writes index.html, wasm_exec.js, the loader (nsgo.js),
// resources, a content-named wasm and nsgo.json, which names them. This
// keeps all but the wasm, which it writes as <wasm>.zst: Go's wasm is
// large, and GitHub Pages can take longer than deploy-pages' ten-minute
// limit to sync it uncompressed. A static server sends a .zst file as it
// is, so the pages get the compressed bytes and decode them.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import site from '../site.config.ts';
import { fetchDocs, repoDirOf, WHOLE_REPO } from '../src/kit/repos.ts';

export const website = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Whole checkouts needed by the web build scripts (nsgo for gallery & live
// previews, game for its playable examples), fetched once per build process.
const WHOLE_REPOS = { nsgo: [WHOLE_REPO], game: [WHOLE_REPO] };

// fetchProductRepo returns a product's checkout, whole at its latest commit:
// the one in NSGO_WEBSITE_REPOS, else the clone the docs come from, so the
// built web apps and the pages showing them are of one commit.
export async function fetchProductRepo(id) {
  await fetchDocs(site, website, { refresh: true, folders: WHOLE_REPOS });
  return repoDirOf(site.products.find((p) => p.id === id), website);
}

// fetchNsgo returns nsgo's checkout, whole at its latest commit.
export function fetchNsgo() {
  return fetchProductRepo('nsgo');
}

const mb = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function findSite(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const candidate = path.join(dir, entry.name);
    if (entry.isDirectory() && existsSync(path.join(candidate, 'index.html'))) return candidate;
  }
  throw new Error(`No web build found under ${dir}`);
}

// compressWasm returns the wasm compressed for a static host that cannot
// set Content-Encoding. At level 19, zstd writes fewer bytes than gzip -9
// and decodes faster in the page. It runs on a thread of its own, beside the
// other apps' builds.
export async function compressWasm(wasm) {
  return { codec: 'zstd', bytes: await Bun.zstdCompress(wasm, { level: 19 }) };
}

// buildWeb builds app, a package path from the root of repo, nsgo's
// checkout, into output and returns its nsgo.json with codec, stream, the compressed
// wasm's name, and streamSize in place of wasm. Several apps may build at once.
export async function buildWeb({ repo, app, name, output }) {
  const scratch = path.join(website, '.web-build', path.basename(output));
  rmSync(scratch, { recursive: true, force: true });
  rmSync(output, { recursive: true, force: true });
  mkdirSync(scratch, { recursive: true });
  try {
    const go = spawn(
      'go',
      ['tool', 'nsgo', 'build', '-target', 'web', '-name', name, '-open=false', '-output', scratch, app],
      { cwd: repo, stdio: 'inherit' },
    );
    const [code, signal] = await once(go, 'exit');
    if (code !== 0) throw new Error(`Building ${name} for the web failed: ${signal ?? `exit code ${code}`}`);
    cpSync(findSite(scratch), output, { recursive: true });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }

  const { wasm, wasmGzip, wasmGzipSize, wasmBrotli, wasmBrotliSize, ...config } = JSON.parse(readFileSync(path.join(output, 'nsgo.json'), 'utf8'));
  const wasmPath = path.join(output, wasm);
  const size = statSync(wasmPath).size;
  const { codec, bytes } = await compressWasm(readFileSync(wasmPath));
  config.codec = codec;
  config.stream = `${wasm}.zst`;
  config.streamSize = bytes.length;
  writeFileSync(path.join(output, config.stream), bytes);
  rmSync(wasmPath);
  for (const ext of ['.br', '.gz', '.gzip', '.brotli']) rmSync(`${wasmPath}${ext}`, { force: true });
  writeFileSync(path.join(output, 'nsgo.json'), `${JSON.stringify(config, null, 2)}\n`);
  console.log(`${name} ready: ${wasm} ${mb(size)} (${mb(bytes.length)} zstd)`);
  return config;
}
