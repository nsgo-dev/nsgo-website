// Builds the site: the gallery and the docs' live app into public/, then
// the pages. One process fetches the repositories once and the steps
// inherit that (fetchDocs), so all are of the same commits: a live box
// names its program by the hash of the code its page shows.
import { execFileSync } from 'node:child_process';
import { website } from './web-build.mjs';

await import('./build-gallery.mjs');
await import('./build-live.mjs');
await import('./build-game-demo.mjs');
execFileSync('bun', ['run', 'vite', 'build'], { cwd: website, env: process.env, stdio: 'inherit' });
