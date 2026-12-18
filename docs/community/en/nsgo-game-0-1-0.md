---
title: "NSGo Game 0.1.0: Scene Editor, 2D & 3D Engine, and Online Services"
description: The first NSGo Game release brings a fixed-step game loop, 2D and 3D rendering and physics, an AI-ready scene editor, and self-hostable online services, all in pure Go.
date: 2026-11-27
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.1.0"
tags: [release, nsgo-game, editor, 3d, multiplayer]
---

NSGo Game 0.1.0 is the first release of the pure-Go game engine built on NSGo. It ships a fixed-step game loop, 2D and 3D rendering and physics, a visual scene editor that AI agents can drive, and the server-side pieces for online games.

## What's New

### A Game Loop on Native NSGo
The `game` package runs a fixed-step `Loop` on NSGo's `RequestAnimationFrame`, interpolating draw frames and pausing in the background. Sprites, atlases and animations draw into a `Canvas`, the `sound` mixer handles effects, music and 2D positional audio, and `input` maps keyboards, game controllers and pointer-locked mouselook to actions and axes. `game new` creates a runnable project, and `game new -list` shows the templates it can start from.

### Scene Editor with Built-In Agent Support
- `game editor` opens a Start Screen, then a scene tree, layers panel, tile palette and a 3D viewport with orbit, pan and fly navigation.
- Scenes are versioned YAML files; `game check` reports broken references with file and line, and `game mv` rewrites them when files move.
- `go tool game mcp install` connects Claude Code or Codex through the editor's MCP server, with an in-place `⌘L` composer, multi-file agent turns you can keep or revert, and per-turn checkpoints with **Rewind to here**.

### 2D and 3D Rendering and Physics
- `render3d` brings glTF 2.0 metallic-roughness PBR shading, cascaded shadow maps, HDR tone mapping, baked lightmaps, fog and KTX2 textures, and scene files can name glTF models directly.
- 2D physics adds polygon, capsule and chain shapes, joints, shape casts and `MoveAndSlide`; `physics3d` adds convex hulls, ragdoll joints, a platform-aware `CharacterController` and glTF colliders.
- Both physics worlds save, restore and checksum their full state, with cross-architecture golden tests for deterministic rollback.

### Self-Hostable Online Services
`game/server` runs headless fixed-step matches with matchmaking, rooms with private codes, per-peer rate limits and Prometheus metrics. `game/net` adds authenticated WebSocket and UDP connections with snapshot replication, and `game/accounts` provides guest-to-email accounts with Ed25519 tokens that game servers verify offline.

### Gameplay, Content and Tooling
- **Gameplay systems**: Behavior trees with blackboards, A*/HPA/navmesh pathfinding, ORCA avoidance and influence maps in `ai`, plus `ability`, `rhythm`, `cutscene` and procedural dungeon generation.
- **Content**: Tiled maps with collision shapes, `*.screen.yaml` HUD screens and a ready-made `SettingsMenu`, YAML localization tables, particles, and a CC0 `placeholder` asset pack drawn in Go.
- **Learning**: Star Catcher, a nine-chapter tutorial game, a web playground that runs the examples beside their source, and documentation in English and Simplified Chinese.

See the full changelog in the [GitHub v0.1.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.1.0), or start from the [NSGo Game home page](/game/).
