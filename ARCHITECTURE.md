# NSGo Website architecture

An Astro site on Starlight that builds nsgo.dev into static files. `src/kit/` is the integration every NSGo-style site shares (header, footer, home, sponsors and roadmap pages, Starlight's frame); everything else is NSGo's own content and pages, fed to the kit through `site.config.ts`. Two scripts build NSGo apps from an nsgo checkout into `public/` so the gallery and the docs' live boxes run in the browser.

## Code map

| Path | Responsibility |
| --- | --- |
| `site.config.ts` | nsgo.dev's settings for the kit: words, navigation, home, sponsors, languages |
| `src/kit/` | The shared integration: Starlight set up as a project site, settings typed in `config.ts` and resolved in `resolve.ts` |
| `src/components/`, `src/pages/` | NSGo's own home sections, Benchmarks and Community pages, feeds, `llms.txt` and sitemaps |
| `src/lib/` | Build-time data: docs sidebar, community posts, benchmarks, version, live-box Markdown plugin |
| `src/scripts/live.ts` | The browser script that mounts the docs' live boxes |
| `docs/public/`, `docs/community/` | Docs and community posts, one folder per language |
| `benchmark/results/` | Benchmark results per desktop, written by nsgo's benchmark runner |
| `scripts/` | Builds of the gallery and live boxes, screenshots, share cards and their tests |
| `public/` | Static files served as is, including `install.sh` |

## Boundaries

- `src/kit/` names no project; NSGo's facts reach it only through `site.config.ts`. Keep anything another project's site would need in the kit, behind a setting.
- The settings must survive `JSON.stringify`: the kit hands them to pages as a virtual module, so components, images and icons are named by path.
- Everything from GitHub, the docs and the results is read at build time; the browser fetches nothing but pages, the search index and the NSGo wasm.
- `public/gallery/` and `public/live/` are generated and ignored; never edit them.
- This repository never vendors NSGo's Go code. The gallery, previews and nsgo tool come from the checkout at `NSGO_REPO`.
- Keep every interface word in all languages of `SITE_LANGS` together; a value a language leaves out falls back to English.

## Core flows

**Build.** `astro build` loads `site.config.ts`, renders every page in every language into `dist/`, reads the star count from GitHub and lets Pagefind index the docs.

**Live boxes.** `scripts/build-live.mjs` gathers each `program` code block in the docs and nsgo's `examples/previews` into one Go app, so a reader downloads NSGo once for the site. A Markdown plugin puts a box before each marked block; `boxes.js` starts the app in it near the viewport.

**Gallery.** `scripts/build-gallery.mjs` builds nsgo's `examples/gallery` for the web behind a loader that streams and decodes the zstd-compressed wasm. GitHub Pages cannot set `Content-Encoding`, so the page decodes it itself.

## Open questions

- Where the published docs and community posts come from: the files in `docs/` are examples since the move out of the nsgo repository.
- How the site is deployed now that the nsgo repository's website workflow no longer builds it.
- How `benchmark/results/` is kept in step with nsgo's benchmark runner.

## Verification

`bun test` covers the wasm build helpers, the gallery's resumable download, versions and community posts; `scripts/test-install.sh` covers `install.sh`. `bun run build` type-checks and builds every page. Look at the pages in a browser after changing components or styles.
