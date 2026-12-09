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
  <a href="https://nsgo.dev">nsgo.dev</a> 的源码，即 Go 界面框架 NSGo 的官网：首页、文档、社区、性能测试、赞助和在线 Gallery。
</p>

## 功能

- 首页展示 NSGo 支持的所有平台、Gallery 的真实截图和工具的工作流程。
- 可搜索的文档来自 [`docs/public/`](../public/)，标记过的代码块在页面里实时运行。
- 社区文章和版本日志来自 [`docs/community/`](../community/)，附带 RSS 订阅。
- 性能页根据 [`benchmark/results/`](../../benchmark/results/) 绘制。
- 赞助页、Web 版的 NSGo Gallery 和 `install.sh` 安装脚本。
- 面向语言模型的 `llms.txt` 和 `llms-full.txt`。
- 界面支持 14 种语言；文档和文章有英文和中文。

## 本地运行

需要 [Bun](https://bun.sh)。在存储库根目录运行：

```sh
bun install
bun run dev
```

站点运行在 <http://localhost:4321/>。搜索只在 `bun run build` 之后的 `bun run preview` 里可用。

Gallery 和文档的实时预览是 NSGo 应用，从本地的 [nsgo](https://github.com/nsgo-dev/nsgo) 检出构建，需要 Go：

```sh
NSGO_REPO=../nsgo bun run build:all
```

没有它们站点也能构建，只是 Gallery 链接和实时预览是空的。

## 配置

| 变量 | 用途 |
| --- | --- |
| `NSGO_REPO` | 构建 Gallery 和实时预览用的 nsgo 检出路径，默认是上一级目录 |
| `GITHUB_TOKEN` 或 `GH_TOKEN` | 从 GitHub 读取页头的星标数；没有时改用 `gh auth token` |

站点的文字、导航和首页在 [`site.config.ts`](../../site.config.ts) 里。

## 部署

站点构建到 `dist/`，作为静态文件部署在 GitHub Pages 上 nsgo.dev 的根路径。

## 开发

在存储库根目录运行：

```sh
bun run build        # typecheck, then build dist/ and its search index
bun test             # unit tests
bun run gallery      # rebuild only the gallery
bun run live         # rebuild only the docs' live boxes
bun run screenshots  # retake the home page's gallery screens
bun run share-cards  # redraw the cards a shared link shows
```

改代码前先读 [ARCHITECTURE.md](../../ARCHITECTURE.md)，协作方式见 [AGENTS.md](../../AGENTS.md)。

## 许可证

nsgo-dev 保留所有权利，源码公开仅供阅读。条款见 [LICENSE](../../LICENSE)。
