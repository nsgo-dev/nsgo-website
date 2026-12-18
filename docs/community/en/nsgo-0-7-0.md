---
title: NSGo 0.7.0: Built-In Updater, GPU Compute & In-App DevTools
description: Built-in signed updater replacing Sparkle and WinSparkle, WGSL GPU compute and ray queries, real-time camera/screen/voice APIs, and an in-app DevTools panel.
date: 2026-12-17
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.7.0
tags: [release, updater, gpu, media, devtools]
---

NSGo 0.7.0 replaces third-party desktop updaters with a built-in signed updater, brings GPU compute pipelines and ray queries across backends, adds real-time camera, screen capture, and voice APIs, and introduces an in-app DevTools panel.

## What's New

### Built-In Direct Updater
NSGo now ships its own signed updater powered by `nsgo-update.yaml` manifests, replacing `Sparkle.framework` on macOS and `WinSparkle.dll` on Windows. It supports mirror fallback, multi-channel feeds, headless download and install APIs, localized release notes, and hybrid ML-DSA-65/Ed25519 keys, alongside new `nsgo sign updates` / `feed` and `nsgo publish preflight updates` commands. `updates.legacy_appcasts` stays enabled by default so existing v0.6 installations can upgrade smoothly.

### GPU Compute and Ray Queries
- Run WGSL compute pipelines on Metal, Direct3D 11, OpenGL, and headless Vulkan.
- Build BLAS/TLAS acceleration structures and run `ray_query` on Metal, Vulkan, and software, with `Device.SupportsHardwareRayQuery()` for capability checks.
- Added the `PreciseMath` pipeline option and WGSL pointer parameters.

### Real-Time Camera, Screen Capture, and Voice
- Stream raw camera frames with the `camera` package.
- Pick individual displays or windows in `screencapture`.
- Run full-duplex voice I/O with OS echo cancellation in `audio/voice`, paired with audio output device routing and `core.AudioSessionVoiceChat`.

### In-App DevTools Panel
Inspect live elements, reactive state, logs, and commit profiles directly inside running apps via `devtools`. Enable it during development with `-panel` or `dev.panel: true`; it is automatically omitted from release builds.

### Platform, UI, and Performance Polish
- **UI & navigation**: Added `ui.Masonry`, `ui.ListRow`, adaptive `ui.TabShell`, shared-element transitions (`core.ScreenShared` with `View.MatchID`), cross-window drag sessions (`desktop.StartDrag`), and search & replace plus screen-reader support in `base/richeditor`.
- **Platform & media**: Added system `Env.AccentColor` across all platforms, Android Material You `Env.DynamicColors` and Android 13+ glass, Windows portable builds, native off-heap image decoding, WOFF/WOFF2 and TTC/OTC font loading, and built-in Japanese (`ja`) and Traditional Chinese (`zh-Hant`) i18n catalogs.
- **Performance & security**: Added lazy auto-sleeping `core.NewMemo`, offscreen `core.Scroll` row culling and lazy `Each` builds, incremental editor layout, `nsgo licenses` notice generation, and stricter verification for pinned downloads, `asset:` reads, updater manifests, and link URL schemes.

## Upgrade Notes

- **Updater**: Remove CI/release steps for Sparkle and WinSparkle, publish `nsgo-update.yaml` beside installers, and migrate `updater` and `updatekey` calls to the new structured APIs. Linux dpkg and pacman packages without NSGo's direct-release marker skip self-updating unless overridden via `updater.Configure`.
- **iPhone text sizing**: Text now draws at authored sizes by default instead of 17/13 scaling; remove `nsgo.UseAuthoredFontSizes` from `nsgo.Run`.
- **Breaking API updates**: Replace `DesktopViewProps.DragValue` with `desktop.StartDrag`, switch `ui.Button`/`ui.AlertAction` `Color` to `ui.ButtonVariant`, move `core.Notification` avatars from `Image` to `Icon`, update `core.Scope.RegisterFont` for its `([]string, error)` return, and migrate `core.CurrentColor` to `core.DeferredColor`.

See the full changelog and migration guide in the [GitHub v0.7.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.7.0), or start with [Getting Started](../../public/en/getting-started.md).
