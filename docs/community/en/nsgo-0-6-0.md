---
title: NSGo 0.6.0
description: End-to-end store publishing and Apple signing, Go tool plugins with standalone nsgo-tsx, explicit ui.SetAdapt, WebAssembly splitting, offscreen hardware GPU rendering, and over 40% lower view memory.
date: 2026-12-10
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.6.0
tags: [release, publish, plugins, tsx, gpu, wasm]
---

NSGo 0.6.0 introduces end-to-end app store publishing and automatic Apple signing, a Go tool plugin system with TSX moved into its own module, explicit adaptive UI controls, post-link WebAssembly splitting, offscreen hardware GPU rendering, and major bundle-size and memory reductions across every target.

## Highlights

- **End-to-end store publishing & Apple signing**: `nsgo publish release` plans and resumes idempotent releases across App Store Connect, Google Play, Microsoft Store, Steam, and Android channel stores — covering TestFlight, in-app purchases and subscriptions, pricing, privacy and data safety declarations, Game Center and Play Games, customer reviews, and post-release vitals — paired with automatic Apple signing in `nsgo sign`.
- **Go tool plugins & standalone `nsgo-tsx`**: External Go module tools pinned in `go.mod` and enabled under `plugins` in `nsgo.yaml` can now join `nsgo build`, `dev`, `check`, and `test` through package `toolplugin` (with `nsgo-X` exposed as `nsgo X`). TSX moves out of the core repository into [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx) as its own module and plugin.
- **Explicit adaptation & desktop overlays**: `ui.SetAdapt` opts subtrees into touch sizing (`Touch`), compact sheets (`Compact`), and platform switches (`System`) explicitly. Anchored desktop popups, menus, selects, and tooltips now extend past small window edges on macOS, Windows, and Linux, and `base.SwipeActions` / `ui.SwipeActions` add row swipe actions with accessibility support.
- **Smaller bundles, WebAssembly splitting & 40%+ lower memory**: Release tree-shaking and lazy startup probes shrink binaries across every target, `wasmsplit` with `core.Deferred` / `core.LoadChunk` loads large web, mini-program, and mini-game apps in chunks, and slimmer per-view structures cut mount memory by over 40% and single-row update allocations by 36x while speeding up builds and hot reloads.
- **Offscreen hardware GPU, streaming Markdown & precompiled shaders**: `gpu.NewHardwareRenderer` renders offscreen on Metal, Direct3D 11, and OpenGL without a window; `textview.MarkdownStream` brings automatic incremental Markdown parsing to `TextView`; `nsgo shader` precompiles Kage and WGSL shaders to compact `.nsgoir` binary IR; and `ui/chat.Composer` adds an atomic inline token model (`Draft`, `Run`, `Token`).

## Notable additions

- **New platform & system packages**: `keyboard` adds system keyboard extensions and input methods on iOS, macOS, and Linux; `screencapture` streams and records displays and windows on macOS 14+; `attest` brings Apple App Attest / DeviceCheck and Android Play Integrity; and `nativeext` provides a versioned in-process desktop native extension C ABI.
- **Dev workflow, templates & updater channels**: `nsgo.yaml`'s `dev.services` and `dev.env` run companion processes alongside `nsgo dev`; new built-in module templates cover `desktop`, `fetch`, `notes`, `tabs`, and `server-todolist`; and `updater` adds release channels (`updater.SetChannel`, `nsgo build -release-channel`) and phased rollouts (`-phased-rollout`).
- **WebView, notifications, shaders & terminal**: `core.WebView` gains named `DataStore` profiles, per-store `Proxy`, `Subresources` filtering, and `Ref.Snapshot`; notifications support interactive `Actions` and custom `Sound`; GPU-compressed textures (KTX2/ETC2) and Kage shaders in `ShaderEffect` / `ScreenEffect` land across backends; and `base/terminal` adds OSC 133 command marks, regex/whole-word search (`SearchWith`), and `View.OnOpenLink`.
- **Stability & platform fixes**: Major fixes harden Linux GTK/Cairo main-thread safety, plug memory retention across editors, terminals, and views, fix Android backdrop-filter crashes and rich-editor IME caret movement, and switch large `DataTable` views to 1:1 scrolling.

## Key breaking changes

- **Standalone `nsgo-tsx` module**: Replace `github.com/nsgo-dev/nsgo/tsx` imports with `github.com/nsgo-dev/nsgo-tsx/pkg/tsx` (and `tsx/pkg` with `pkg/nsgopkg`), switch the pinned tool to `github.com/nsgo-dev/nsgo-tsx/cmd/nsgo-tsx`, and move `theme`, `tailwind`, `status_bar`, `capabilities`, and `limits` under the plugin entry in `nsgo.yaml`.
- **Explicit `ui.SetAdapt`**: Phones and tablets now use desktop 28-point controls and centered dialogs by default. Call `ui.SetAdapt(cx, ui.Adapt{Touch: ui.TouchAuto, Compact: ui.CompactAuto})` at your root to keep touch sizing and compact sheets; `Presentation` on `ui.Menu` / `ContextMenu` / `Select` / `Combobox` / `DatePicker` and `ui.Switch.Variant` have been removed in favor of `ui.SetAdapt`.
- **Standalone Android Google Play libraries**: `nsgo build -target android_arm64` no longer bundles Google Play Review, Play In-App Updates, or `play-services-*` bytecode. Apps that need them should build with `nsgo build -embed` and add the Gradle dependencies in their host project.
- **Canvas, animation & core API updates**: `core.Keyframes` is now a comparable value type (`k.Active()` / `Equal`); `Drawing.DrawAtlas` takes `[]core.AtlasSprite` with 2×3 `core.AtlasTransform`; `DrawOp.Mesh` moves to `Drawing.MeshVertices(op)`; `core.KeyLabel` takes a fourth `lang` BCP 47 tag; and `core.Scope.CheckForUpdates` takes `core.UpdateRequest`.
- **Go 1.27.5 baseline**: NSGo 0.6.0 requires Go 1.27.5 or later.

For the full list of changes, bug fixes, and migration steps, see the [v0.6.0 release on GitHub](https://github.com/nsgo-dev/nsgo/releases/tag/v0.6.0) or get started with the [documentation](../../public/en/getting-started.md).
