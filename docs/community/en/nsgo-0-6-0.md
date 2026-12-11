---
title: NSGo 0.6.0: Store Publishing & 40% Less Memory
description: Publish straight to app stores from the CLI, cut view memory by over 40%, split large web bundles, and use TSX as a standalone plugin.
date: 2026-12-10
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.6.0
tags: [release, publish, plugins, tsx, gpu, wasm]
---

NSGo 0.6.0 focuses on shipping real apps faster: one-command store publishing, much lower memory usage, smaller builds, and a cleaner plugin architecture with TSX moved into its own module.

## What's New

### Publish Directly to App Stores
`nsgo publish release` handles resumable releases across App Store Connect, Google Play, Microsoft Store, Steam, and major Android stores—including TestFlight, pricing, in-app purchases, and post-release vitals. Paired with `nsgo sign`, Apple certificates and provisioning profiles are signed automatically.

### 40%+ Less Memory and Smaller Builds
- Streamlined view internals cut mounted memory usage by over 40% while speeding up builds and hot reload.
- Release builds tree-shake unused features so binaries stay lean across platforms.
- Large WebAssembly and mini-program apps can now split code into on-demand chunks for faster first load.

### Standalone TSX and Tool Plugins
- TSX now lives in its own repository, [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx), keeping core NSGo smaller for pure Go apps.
- External Go tools can plug directly into `nsgo build`, `dev`, `check`, and `test`.

### Better Cross-Platform Polish
- **Explicit device adaptation**: Apps keep consistent desktop sizing by default, and you can opt into touch-friendly sizing and compact bottom sheets where needed.
- **Desktop popovers without clipping**: Menus, dropdowns, and tooltips can now extend cleanly past small window edges.
- **More native capabilities**: Added system keyboard extensions, macOS screen capture, device attestation, headless hardware GPU rendering, and streaming Markdown rendering.

## Upgrade Notes

- **TSX apps**: Switch imports to `github.com/nsgo-dev/nsgo-tsx` and move TSX settings under plugins in `nsgo.yaml`.
- **Touch & compact UI**: Opt in explicitly at the root if you want touch sizing and compact sheets on phones and tablets.
- **Go version**: Minimum required Go version is now 1.27.5.

See the full changelog and migration details in the [GitHub v0.6.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.6.0), or start with [Getting Started](../../public/en/getting-started.md).
