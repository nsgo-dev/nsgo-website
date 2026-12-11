---
title: NSGo 0.4.0: Copy & Own Complex Components
description: Copy customizable components into your repo with nsgo add, package standalone watchOS apps, and add macOS QuickLook and HarmonyOS tabs.
date: 2026-11-28
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.4.0
tags: [release, cli, watchos, macos, harmonyos, gpu]
---

NSGo 0.4.0 introduces source-level component copying so you can customize complex UI blocks freely, alongside standalone watchOS packaging, macOS QuickLook support, and HarmonyOS improvements.

## What's New

### Copy Components Directly Into Your Project
With `nsgo add`, `nsgo diff`, and `nsgo remove`, you can copy rich components (like chat views, code editors, and terminals) from the built-in registry or your own team registry straight into your codebase, while automatically rewriting imports and tracking upstream updates.

### Standalone watchOS Apps & Digital Crown
Build standalone watchOS `.ipa` packages ready for the App Store, with Digital Crown support for custom controls alongside native scrolling and VoiceOver.

### macOS QuickLook, HarmonyOS & Graphics
- **macOS QuickLook**: Provide Finder thumbnails and Spacebar previews for your app's document types.
- **HarmonyOS**: Added native tab bars and persistent WebView cookies.
- **Fonts & GPU**: Added variable font support, canvas shaders, and 3D GPU textures.

## Upgrade Notes

- `nsgo.yaml` now rejects unknown keys so typos are caught early with `nsgo check`.
- The game CLI now lives in its own standalone `nsgo-game` tool instead of being bundled in `nsgo`.
- `nsgo test` follows standard Go package patterns—pass `./...` to test subdirectories recursively.

See the full changelog in the [GitHub v0.4.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.4.0).
