// Builds the site: the gallery and the docs' live app into public/, then
// the pages. One process fetches the repositories once and the steps
// inherit that (fetchDocs), so all are of the same commits: a live box
// names its program by the hash of the code its page shows. The gallery and
// the live app share nsgo's packages, so the second compiles only its own;
// the game's examples build beside them on another version of nsgo.
import { execFileSync } from 'node:child_process';
import { website } from './web-build.mjs';

await Promise.all([
  import('./build-gallery.mjs').then(() => import('./build-live.mjs')),
  import('./build-game-demo.mjs'),
]);
execFileSync('bun', ['run', 'vite', 'build'], { cwd: website, env: process.env, stdio: 'inherit' });
