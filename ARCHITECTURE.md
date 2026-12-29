# NSGo Website architecture

A SolidJS 2 + TanStack Start + UI SDK site that prerenders nsgo.dev into static files: the home pages and docs of every NSGo product, under one set of languages and themes. NSGo is served at the root and every other product under `/<id>/`, each behind its language's code (`/zh/media/docs/`). `source/src/kit/` is the shared site kit; each product's settings, home page parts and own pages live in `source/products/<id>/`.

## Code map

| Path | Responsibility |
| --- | --- |
| `assets/` | Icon Composer projects: the app icon (`AppIcon.icon`, exported as `icon.png`) and the dock's applications icon (`Applications.icon`, exported into the kit's assets) |
| `source/site.config.ts` | The site's address, languages and products, in their order, and the products with sites of their own its dock links to |
| `source/links/` | The logos of those linked products |
| `source/products/<id>/` | A product: `product.ts` settings, home page components and styles, assets, and its `public/` folder served under its path (favicon, share cards) |
| `source/products/nsgo/` | Also NSGo's Benchmarks page (`pages.tsx`) and the contract it reads nsgo's results by (`lib/benchmark-results.ts`) |
| `source/src/kit/` | The shared kit: Solid + UI SDK shell and pages, Markdown/Shiki loader, docs fetching, Vite plugin, settings typed in `config.ts` and resolved in `resolve.ts` |
| `source/src/routes/` | One splat route that resolves language, product and page (`-resolve.ts`) and renders its view (`-page.tsx`), plus the index and 404 routes |
| `source/src/components/`, `source/src/lib/` | The site's own parts: community posts, the apps' screenshots, RSS, `llms.txt`, versions, visit statistics, live-box Markdown helper |
| `source/src/pages.ts` | The products' own pages, such as NSGo's benchmarks |
| `source/scripts/` | The build: NSGo's gallery, live boxes and NSGo Game's playable demos compiled to wasm from their clones, their loaders and frames, then the pages; also gallery screenshots and every product's share cards |
| `source/src/scripts/live.ts` | The browser script that mounts the docs' live boxes |
| `docs/community/` | Community posts, one folder per language, kept in this repository |

## Boundaries

- `source/src/kit/` names no product; products reach it only through their settings. Keep anything another product's site would need in the kit, behind a setting.
- Every product shares one frame, so products read as one site: the kit fixes the header's order, the footer's links and the dock of products, while each product owns its home page's closing section.
- Docs belong to each product's repository: the build clones them shallow into `source/.cache/repos/` from each product's `main` branch and never keeps a copy here.
- Benchmark results belong to nsgo: its runner writes `benchmark/results/<os>.json` and its `benchmark/README.md` describes them, while the site owns their names, colors, words and layout. The build reads them from nsgo's clone and stops on a format it does not know; a framework or case new to the site is left out with a warning until the page has words for it.
- The settings must survive `JSON.stringify`: the Vite plugin hands them to pages as virtual modules, so components, images and icons are named by path.
- Everything from GitHub, the docs and the results is compiled at build time; the browser fetches nothing but pages, per-page static JSON data under `assets/data/`, the Pagefind search index and any generated NSGo wasm.
- Visits are counted in the Umami website NSGo's gallery shares, every product's together, each page tagged with its product's id; native apps and demos report to the same site under `/<id>/app/` or `/<id>/demo/` tagged `<id>-app` or `<id>-demo` (NSGo's gallery uses `nsgo-gallery-web` on the web and `nsgo-gallery` natively, and NSGo Game's demo hub uses `nsgo-game-demo-web`).
- PostHog receives page views, clicks on the calls to action and session replays from the pages on nsgo.dev, in a project other sites share, so every event carries `site: nsgo.dev`. Form fields are masked, and a browser that asks not to be tracked loads nothing. `PRIVACY.md`, linked from the footer, tells visitors; change it with what is collected.
- The gallery, component previews and NSGo Game's demos are built by nsgo's own tool from their repositories' clones; the site owns only the pages around them. `source/public/gallery/`, `source/public/live/` and `source/public/game/` are generated and ignored; never edit them.
- Keep every interface word in all languages of `SITE_LANGS` together; a value a language leaves out falls back to English.

## Core flows

**Paths.** A product id can be neither a language code nor a path of the site (`docs`, `community`, …). A link in a product's settings is the product's (`docs/`), the site's when it starts with `/` (`/community/`), or a part of its home page (`#features`). The theme and language choices are the site's, kept in `localStorage`; switching language swaps only the path's first segment. A page loaded afresh moves to the chosen language, but the selector shows the page's own language whenever the two differ, as going back does not reload. Switching product from a docs page opens the same page when both products' docs have it, else the other's docs entry; from any other page, its home page.

**Build.** `bun run build` first compiles NSGo's gallery, one app holding every live box of the docs and NSGo Game's playable examples (`/game/demo/`), then the pages, all from one fetch: a box names its program by the hash of the code its page shows. Wasm ships as zstd the pages decode, since GitHub Pages is slow to sync it uncompressed. The dev server compiles none of them and serves what the last build left. From `source/`, `vite.config.ts` fetches each product's docs repository, nsgo's with its benchmark results (a dev server reuses its clones), then `vite build` prerenders every product's pages in every language, promotes `dist/client/` into `dist/`, copies each product's `public/` under its path, writes static endpoints (`robots.txt`, sitemaps, NSGo's `llms.txt` and raw docs Markdown, localized RSS feeds) and runs Pagefind over the HTML.

**Content & search.** `source/src/kit/vite-plugin.ts` compiles Markdown once per file on demand with unified/remark/rehype and Shiki dual themes (`github-dark-default` / `github-light-default`), serving it in memory during SSR and as per-page JSON under `assets/data/` for client navigation, while the settings' code blocks live in `virtual:nsgo-website/code-blocks` and a component's own come from importing a source file with `?highlight`. A prerendered page's hydration data leaves out its docs or post HTML, which the client reads back from the page (`page-html.ts`), so a long page is not carried twice. A product's sidebar is its setting or else its pages' front matter (`group`, `order`); links between its pages become site paths and links to other files of its repository lead to GitHub. Pages carry their product as a Pagefind filter, so search stays within the product it is opened in.

## Open questions

None at present.

## Verification

From `source/`, `bun test` covers versions, visit tags, community posts, doc links, the benchmark contract and the gallery's resumable download; `bun scripts/test-gallery-resume.mjs` drives the built gallery in Chrome, and `sh scripts/test-install.sh` runs `install.sh` against fake releases. `bun run build` type-checks (`tsc --noEmit`), compiles the gallery and live previews, fetches the docs, prerenders every page, writes static endpoints and builds the Pagefind index. Look at the pages in a browser after changing components or styles.
