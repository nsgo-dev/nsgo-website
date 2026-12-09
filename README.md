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
  The source of <a href="https://nsgo.dev">nsgo.dev</a>, the website of the NSGo UI framework for Go: home page, docs, community, benchmarks and sponsors.
</p>

## Features

- Home page with every platform NSGo runs on, gallery screens and the tool's workflow.
- Searchable docs from [`docs/public/`](docs/public/) built with SolidJS, TanStack Start, UI SDK and Pagefind.
- Community posts and release notes from [`docs/community/`](docs/community/), with localized RSS feeds.
- Benchmarks page drawn from [`benchmark/results/`](benchmark/results/).
- Sponsors page and the `install.sh` installer.
- `llms.txt` and `llms-full.txt` for language models.
- Fourteen interface languages; docs and posts in English and Chinese.

## Run locally

Needs [Bun](https://bun.sh). From `source/`:

```sh
bun install
bun run dev
```

The site runs at <http://localhost:4321/>. Search works in `bun run build` followed by `bun run preview`.

## Configuration

| Variable | Used for |
| --- | --- |
| `GITHUB_TOKEN` or `GH_TOKEN` | Reading the header's star count from GitHub; falls back to `gh auth token` |

The site's words, navigation and home page live in [`source/site.config.ts`](source/site.config.ts).

## Deployment

The site is prerendered into `source/dist/` and served as static files at the root of nsgo.dev on GitHub Pages.

## Development

From `source/`:

```sh
bun run build        # typecheck, prerender dist/ and build its Pagefind search index
bun run preview      # preview the built static dist/ locally
bun test             # unit tests
```

Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing code and [AGENTS.md](AGENTS.md) for how work is done here.

## License

All rights reserved by nsgo-dev; the source is published to be read only. See [LICENSE](LICENSE) for the terms.
