<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/banner/en-dark.webp">
    <source media="(prefers-color-scheme: light)" srcset=".github/banner/en-light.webp">
    <img alt="NSGo Website" src=".github/banner/en-light.webp" width="100%">
  </picture>
</p>

<h1 align="center">NSGo Website</h1>

<p align="center">
  <strong>English</strong> |
  <a href="docs/readme/README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://nsgo.dev"><img alt="Website" src="https://img.shields.io/badge/website-nsgo.dev-0969da"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-proprietary-lightgrey"></a>
</p>

<p align="center">
  <a href="https://github.com/oneo-me"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-oneo--me-181717?logo=github&logoColor=white"></a>
  <a href="https://oneo.me"><img alt="Blog" src="https://img.shields.io/badge/Blog-oneo.me-0969da"></a>
  <a href="https://x.com/oneo666"><img alt="X" src="https://img.shields.io/badge/X-%40oneo666-000000?logo=x&logoColor=white"></a>
  <a href="https://github.com/sponsors/oneo-me"><img alt="GitHub Sponsors" src="https://img.shields.io/badge/GitHub%20Sponsors-ea4aaa?logo=githubsponsors&logoColor=white"></a>
</p>

<p align="center">
  The source of <a href="https://nsgo.dev">nsgo.dev</a>, the website of NSGo and its products: their home pages and docs, the community, benchmarks and sponsors.
</p>

## Features

- NSGo at the root and each other product at `/<id>/`: NSGo Launcher at `/launcher/`, NSGo Game at `/game/`, NSGo TSX at `/tsx/`, NSGo UI at `/ui/`, NSGo Media at `/media/`, NSGo Rich at `/rich/`, Kiln at `/kiln/`, NSGo Stage at `/stage/`, NSGo Remote at `/remote/`, NSGo Deployer at `/deployer/`, NSGo Cloudflare at `/cloudflare/`, the apps Agio at `/agio/`, Weft at `/weft/`, Packsmith at `/packsmith/`, Scenra at `/scenra/`, Hando at `/hando/`, nsgo-pet at `/pet/` and Onegit at `/onegit/`, and the tool setup-nsgo at `/setup-nsgo/`, sharing one language and theme setting. A dock at the foot of every page holds NSGo Launcher and the libraries, as many as the window fits; `/projects/` lists them all with Awesome NSGo and every other public `nsgo-dev` repository but the site's own, the CI status page and the Homebrew tap, filtered by tag.
- A home page for each product, designed here, with every platform NSGo runs on, gallery screens and the tool's workflow on NSGo's.
- NSGo's gallery at `/gallery/`, NSGo Game's playable examples at `/game/demo/` and live previews in NSGo's docs, compiled to WebAssembly when the site builds.
- Searchable docs, fetched from each product's repository when the site builds, built with SolidJS, TanStack Start, UI SDK and Pagefind.
- Community posts and release notes from [`docs/community/`](docs/community/), with localized RSS feeds.
- NSGo's benchmarks page, drawn from the results in [nsgo's `benchmark/results/`](https://github.com/nsgo-dev/nsgo/tree/main/benchmark/results) when the site builds.
- Sponsors page and the `install.sh` installer.
- `llms.txt` and `llms-full.txt` for language models.
- Fourteen interface languages; docs and posts in the languages their repositories have.

## Run locally

Needs [Bun](https://bun.sh), and [Go](https://go.dev) to build the gallery and the live previews. From `source/`:

```sh
bun install
bun run dev
```

The site runs at <http://localhost:4321/>. Run `bun run gallery`, `bun run live` and `bun run game-demo` once to have the gallery, docs' live previews and game demos there. Search works in `bun run build` followed by `bun run preview`.

## Configuration

| Variable | Used for |
| --- | --- |
| `GITHUB_TOKEN` or `GH_TOKEN` | Cloning private docs repositories and reading star counts from GitHub; falls back to `gh auth token` |
| `NSGO_WEBSITE_REPOS` | A folder of local checkouts, as `<folder>/<owner>/<name>`, whose docs, benchmark results and, for nsgo, code are read in place of a clone |

The site's products are listed in [`source/site.config.ts`](source/site.config.ts); each product's words, navigation and home page live in its `source/products/<id>/product.ts`.

## Deployment

The site is prerendered into `source/dist/` and served as static files at the root of nsgo.dev on GitHub Pages.

The [Website workflow](https://github.com/nsgo-dev/nsgo-website/actions/workflows/website.yml) publishes automatically on pushes to `main` that affect the site and daily at 00:00 UTC+8 (16:00 UTC), and can also be run by hand on `main` (for instance, right after docs or code changes in a product's repository). Each build takes the latest docs, benchmark results and gallery from each product's `main` branch. Running it on another branch only builds.

## Development

From `source/`:

```sh
bun run build        # typecheck, build the gallery, game demos and live previews, prerender dist/ and index it
bun run gallery      # build only the gallery
bun run game-demo    # build only NSGo Game's playable examples
bun run live         # build only the docs' live previews
bun run screenshots  # retake the home page's gallery screenshots after bun run gallery, needs macOS and Chrome
bun run share-cards  # redraw every product's 1200×630 share cards, needs Chrome
bun run preview      # preview the built static dist/ locally
bun test             # unit tests
sh scripts/test-install.sh  # install.sh against fake releases, needs python3
```

Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing code and [AGENTS.md](AGENTS.md) for how work is done here.

## License

All rights reserved by nsgo-dev; the source is published to be read only. See [LICENSE](LICENSE) for the terms.
