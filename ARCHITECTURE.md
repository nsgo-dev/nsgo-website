# NSGo Website architecture

A SolidJS 2 + TanStack Start + UI SDK site that prerenders nsgo.dev into static files. `source/src/kit/` is the shared site kit (header, footer, docs shell, home, sponsors and roadmap pages, Markdown/Shiki pipeline, Vite plugin); everything else is NSGo's own content and pages, fed to the kit through `source/site.config.ts`.

## Code map

| Path | Responsibility |
| --- | --- |
| `assets/` | App icon Icon Composer project (`AppIcon.icon`) and its exported `icon.png` |
| `source/site.config.ts` | nsgo.dev's settings for the kit: words, navigation, home, sponsors, languages |
| `source/src/kit/` | The shared kit: Solid + UI SDK shell and pages, Markdown/Shiki loader, Vite plugin, settings typed in `config.ts` and resolved in `resolve.ts` |
| `source/src/components/`, `source/src/routes/` | NSGo's own home sections, Benchmarks and Community views, and TanStack Router routes |
| `source/src/lib/` | Build-time data: docs sidebar, community posts, benchmarks, version, `llms.txt`, live-box Markdown helper |
| `source/src/scripts/live.ts` | The browser script that mounts the docs' live boxes |
| `docs/public/`, `docs/community/` | Docs and community posts, one folder per language |
| `benchmark/results/` | Benchmark results per desktop, written by nsgo's benchmark runner |
| `source/public/` | Static files served as is, including `install.sh` |

## Boundaries

- `source/src/kit/` names no project; NSGo's facts reach it only through `source/site.config.ts`. Keep anything another project's site would need in the kit, behind a setting.
- The settings must survive `JSON.stringify`: the Vite plugin hands them to pages as virtual modules, so components, images and icons are named by path.
- Everything from GitHub, the docs and the results is compiled at build time; the browser fetches nothing but pages, the Pagefind search index and any generated NSGo wasm.
- `source/public/gallery/` and `source/public/live/` are generated and ignored; never edit them.
- Keep every interface word in all languages of `SITE_LANGS` together; a value a language leaves out falls back to English.

## Core flows

**Build.** From `source/`, `vite build` runs TanStack Start prerendering across all routes in all languages, promotes `dist/client/` into `dist/`, writes static endpoints (`robots.txt`, sitemaps, `llms.txt`, `llms-full.txt`, raw docs Markdown, localized RSS feeds) and runs Pagefind to index the prerendered HTML into `dist/pagefind/`.

**Content & search.** `source/src/kit/vite-plugin.ts` compiles Markdown from `docs/` once per file with unified/remark/rehype and Shiki dual themes (`one-dark-pro` / `one-light`), serving the precompiled data via `virtual:nsgo-website/content`. The search dialog (`@ui-sdk/solid/dialog`) loads `/pagefind/pagefind.js` in production builds.

## Open questions

- Where the published docs and community posts come from: the files in `docs/` are examples since the move out of the nsgo repository.
- How the site is deployed now that the nsgo repository's website workflow no longer builds it.
- How `benchmark/results/` is kept in step with nsgo's benchmark runner.

## Verification

From `source/`, `bun test` covers versions and community posts. `bun run build` type-checks (`tsc --noEmit`), prerenders every page, writes static endpoints and builds the Pagefind index. Look at the pages in a browser after changing components or styles.
