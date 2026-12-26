<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../.github/banner/zh-dark.webp">
    <source media="(prefers-color-scheme: light)" srcset="../../.github/banner/zh-light.webp">
    <img alt="NSGo Website" src="../../.github/banner/zh-light.webp" width="100%">
  </picture>
</p>

<h1 align="center">NSGo Website</h1>

<p align="center">
  <a href="../../README.md">English</a> |
  <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://nsgo.dev"><img alt="网站" src="https://img.shields.io/badge/website-nsgo.dev-0969da"></a>
  <a href="../../LICENSE"><img alt="许可证" src="https://img.shields.io/badge/license-proprietary-lightgrey"></a>
</p>

<p align="center">
  <a href="https://github.com/oneo-me"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-oneo--me-181717?logo=github&logoColor=white"></a>
  <a href="https://oneo.me"><img alt="博客" src="https://img.shields.io/badge/%E5%8D%9A%E5%AE%A2-oneo.me-0969da"></a>
  <a href="https://x.com/oneo666"><img alt="X" src="https://img.shields.io/badge/X-%40oneo666-000000?logo=x&logoColor=white"></a>
  <a href="https://github.com/sponsors/oneo-me"><img alt="GitHub 赞助" src="https://img.shields.io/badge/GitHub%20%E8%B5%9E%E5%8A%A9-ea4aaa?logo=githubsponsors&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://nsgo.dev">nsgo.dev</a> 的源码，即 NSGo 及其旗下产品的官网：各产品的首页与文档、社区、性能测试与赞助。
</p>

## 功能

- NSGo 位于根路径，其他产品各在 `/<id>/` 下：NSGo Launcher 在 `/launcher/`，NSGo Game 在 `/game/`，NSGo TSX 在 `/tsx/`，NSGo UI 在 `/ui/`，NSGo Media 在 `/media/`，NSGo Rich 在 `/rich/`，Kiln 在 `/kiln/`，NSGo Stage 在 `/stage/`，NSGo Remote 在 `/remote/`，NSGo Deployer 在 `/deployer/`，NSGo Cloudflare 在 `/cloudflare/`，应用 Agio 在 `/agio/`、Weft 在 `/weft/`、Packsmith 在 `/packsmith/`、Scenra 在 `/scenra/`、Hando 在 `/hando/`、nsgo-pet 在 `/pet/`、Onegit 在 `/onegit/`，工具 setup-nsgo 在 `/setup-nsgo/`，共用一套语言和主题设置。每页底部的 Dock 放 NSGo Launcher 和各个库，窗口放得下几个就显示几个；`/projects/` 列出全部产品、Awesome NSGo，以及 `nsgo-dev` 下除本站、CI 状态页和 Homebrew tap 以外的其他公开仓库，可按标签筛选。
- 每个产品的首页都在这里设计；NSGo 的首页展示它支持的所有平台、Gallery 截图和工具的工作流程。
- `/gallery/` 的 NSGo Gallery、`/game/demo/` 的 NSGo Game 示例和文档里的实时预览，在网站构建时编译为 WebAssembly。
- 基于 SolidJS、TanStack Start、UI SDK 与 Pagefind 构建的可搜索文档，构建时从各产品的存储库拉取。
- 社区文章和版本日志来自 [`docs/community/`](../community/)，附带多语言 RSS 订阅。
- NSGo 的性能页，在网站构建时根据 [nsgo 的 `benchmark/results/`](https://github.com/nsgo-dev/nsgo/tree/main/benchmark/results) 绘制。
- 赞助页和 `install.sh` 安装脚本。
- 面向语言模型的 `llms.txt` 和 `llms-full.txt`。
- 界面支持 14 种语言；文档和文章的语言取决于各自的存储库。

## 本地运行

需要 [Bun](https://bun.sh)；编译 Gallery 和实时预览还需要 [Go](https://go.dev)。在 `source/` 目录运行：

```sh
bun install
bun run dev
```

站点运行在 <http://localhost:4321/>。要在其中使用 Gallery、文档实时预览和游戏示例，先运行一次 `bun run gallery`、`bun run live` 和 `bun run game-demo`。搜索功能在 `bun run build` 之后的 `bun run preview` 中可用。

## 配置

| 变量 | 用途 |
| --- | --- |
| `GITHUB_TOKEN` 或 `GH_TOKEN` | 克隆私有的文档存储库，并从 GitHub 读取星标数；没有时改用 `gh auth token` |
| `NSGO_WEBSITE_REPOS` | 本地检出的存储库所在的文件夹，按 `<文件夹>/<所有者>/<名称>` 存放，直接读取其中的文档、性能测试结果和 nsgo 的代码而不克隆 |

站点的产品列在 [`source/site.config.ts`](../../source/site.config.ts) 里；每个产品的文字、导航和首页在它的 `source/products/<id>/product.ts` 里。

## 部署

站点预渲染到 `source/dist/`，作为静态文件部署在 GitHub Pages 上 nsgo.dev 的根路径。

[Website 工作流](https://github.com/nsgo-dev/nsgo-website/actions/workflows/website.yml)会在影响站点的改动推送到 `main` 时以及每天 00:00（UTC+8，即 16:00 UTC）自动发布，也可以在 `main` 上手动运行（例如产品存储库的文档或代码更新后立即发布）。每次构建取各产品 `main` 分支最新的文档、基准测试结果和 Gallery。在其他分支上运行只构建，不部署。

## 开发

在 `source/` 目录运行：

```sh
bun run build        # 类型检查、编译 Gallery、游戏示例和实时预览、预渲染 dist/ 并构建搜索索引
bun run gallery      # 只编译 Gallery
bun run game-demo    # 只编译 NSGo Game 的在线示例
bun run live         # 只编译文档的实时预览
bun run screenshots  # 在 bun run gallery 之后重拍首页的 Gallery 截图，需要 macOS 和 Chrome
bun run share-cards  # 重绘各产品的 1200×630 分享图，需要 Chrome
bun run preview      # 本地预览构建后的静态 dist/
bun test             # 单元测试
sh scripts/test-install.sh  # 用模拟的发布版本测试 install.sh，需要 python3
```

改代码前先读 [ARCHITECTURE.md](../../ARCHITECTURE.md)，协作方式见 [AGENTS.md](../../AGENTS.md)。

## 许可证

nsgo-dev 保留所有权利，源码公开仅供阅读。条款见 [LICENSE](../../LICENSE)。
