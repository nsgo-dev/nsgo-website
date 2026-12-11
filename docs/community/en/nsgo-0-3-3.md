---
title: NSGo 0.3.3: HDR Output, Pure-Go Windows Installers & 14 Languages
description: Desktop HDR output and zero-copy video textures, native Windows installers with no external tools, and docs in 14 languages.
date: 2026-11-25
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.3
tags: [release, hdr, gpu, windows, cli, i18n]
---

NSGo 0.3.3 adds desktop HDR support, pure-Go Windows installers, smarter CLI version delegation, and expands the website and docs to 14 languages.

## What's New

### Desktop HDR & Zero-Copy Video
- macOS, Windows, and Linux now support HDR output and expose display HDR capabilities.
- Windows and Linux can sample hardware-decoded video frames with zero-copy GPU texture import.

### Pure-Go Windows Installers
`nsgo build` now builds native Windows installers and uninstallers directly in Go—no NSIS required—with in-place upgrades for existing installations.

### Smarter CLI Extensions & Version Delegation
The global `nsgo` command automatically delegates to the version pinned in your project and resolves custom `nsgo <cmd>` tool extensions automatically.

### Website & Docs in 14 Languages
Alongside English and Simplified Chinese, the site and docs now support Traditional Chinese, Japanese, Korean, Spanish, French, German, Portuguese, Russian, Italian, Vietnamese, Indonesian, and Turkish.

### Smaller Builds & Platform Polish
- Unused backends (shaders, canvas, video, WebView) are no longer linked into your binary.
- Added Linux background blur, Linux/Windows location services, local network permissions, iOS Share Extension inbox, and Android remote terminal support.

See the full changelog in the [GitHub v0.3.3 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.3).
