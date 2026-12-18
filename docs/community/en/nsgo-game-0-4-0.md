---
title: "NSGo Game 0.4.0: AI-Assisted Editor, Streaming Scenes & a Full Online Stack"
description: The 0.4 line brings editor agents and plugins, scene streaming and reusable parameters, lightmaps and terrain in 3D, a richer gameui, 3D cutscenes, and self-hosted online services.
date: 2026-12-08
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.4.0"
tags: [release, nsgo-game, editor, online, 3d]
---

NSGo Game 0.4 is the biggest release yet. Tags v0.4.0 through v0.4.3 all shipped on the same day, and their changelog holds about 1,700 entries. The editor gains AI agents and plugins, scenes learn to stream and take parameters, 3D gets baked lighting and terrain, and the online packages grow into a complete self-hostable backend.

## What's New

### An Editor That Works With Agents and Plugins
- The editor's built-in agent can point at any Anthropic- or OpenAI-format endpoint, and local agents include Claude Code, Codex and Gemini CLI (`gemini --acp`). Weekly, per-request and tool-call spend limits are tracked in `.nsgo/usage.yaml`.
- The editor's MCP server gains Live Play tools, versioned `scene_edit` writes and asset contact sheets, and serves the built-in `nsgo-game` agent skill.
- Plugins can add agent tools, context-menu actions, settings tabs, importers, previews and build hooks. You can write them as Go modules (`game plugin new/add/sync`) or as sandboxed TSX scripts under `editor/plugins/` that hot-reload.
- The Profiler adds a **GPU** tab, **Frame Debug**, **Monitors**, CPU recording and heap snapshots.

### Scene Format: Streaming, Parameters and Rules
- Scenes can declare a `partition:` grid with `dataLayers:`, which `sceneformat.Streamer` loads and unloads at runtime. `go tool game partition` and `game release` bake the partition data.
- Reusable scenes declare typed parameters, and the inspector can promote a field to a parameter in one step. Connections take `when` conditions and expression arguments.
- New built-in components include eight controller behaviors (`platform`, `eight_direction`, `tile_movement`, `car`, `drag_drop`, `turret`, `line_of_sight`, `path_agent`), plus `path2d`, `line2d`/`polygon2d`, `vcam`, `smart_object`, `map_event` and scene `sound` emitters.
- `BuiltScene.Instantiate`, `QueueFree` and zero-allocation `InstancePool` spawn scene files at runtime.

### 3D: Baked Lighting, Terrain and Fog
`render3d/lightbake` is a pure-Go lightmap and light-probe baker whose results load from `*.lightmaps.yaml` sidecars. Scenes add `terrain:` objects with LOD and foliage, local fog volumes, LUT color grading with `.cube` files, KTX2 and `KHR_texture_basisu` textures, more CSG shapes, glTF morph weights and lights, and 3D billboard particles. `scenemodel.Renderer` can now add and remove objects at runtime.

### gameui and Accessibility
`ScrollList`, `TextField`/`TextArea` with IME input, `Dropdown`, `MenuButton`, `Tabs` and modal `Layers` join the toolkit. Screen files gain `list`, `slider`, `toggle` and `image` nodes, named states, data binding, and v2 fragments with per-use overrides. Screens also expose accessibility nodes to screen readers, and you can add one-switch focus scanning, global text scaling and a first-launch accessibility prompt. The editor previews scenes under simulated color-vision deficiencies.

### 3D Cutscenes
Timeline cutscenes now run in 3D scenes, with `shot`, `orbit` and `dolly` camera actions and a `blendOut` back to gameplay. New `signal`, `activation`, `animation` and two-bone `ik` tracks join the existing ones, and cutscenes hand off through `camera.Director`.

### Online, Tooling and Platforms
- **Netplay**: A typed `Router` with RPC, per-peer interest management and bandwidth budgets, client-owned entities, compression on both UDP and WebSocket, congestion pacing, LAN discovery and `NewListenHost`.
- **Services**: Accounts gain OIDC and Sign in with Apple, email verification, suspension and an admin API. New self-hosted social, economy, realtime and analytics services join them, along with a SQL leaderboard ranker, zero-downtime `gameserver` handoff and a load-test bot.
- **Platforms**: Steam and Epic Online Services boundaries, WeChat and Douyin mini-game release destinations, App Store and WeChat Pay verification, and China anti-addiction compliance.
- **Tooling**: `game mod`, `game migrate`, signed plugin libraries, store screenshot capture, and new MCP tools for game state diffs, logs, UI trees and 3D inspection.

## Upgrade Notes

- **Project file**: Run `game migrate` to move version 1 `game.yaml` files to version 2, where `editor.plugins` becomes top-level `plugins:`.
- **scene3d**: Use `Node.SetParent(parent, keepWorld)` in place of `Reparent`/`ReparentKeepWorld`, and `CullFrustum`/`QueryFrustum` in place of `QueryFrustumVolume`.
- **Netplay**: `ReplicationVersion` is now 3, and `ServerWorld.Spawn` takes variadic `SpawnOption`s.
- **Other API changes**: `render3d.GPUTimer` now uses GPU timestamp queries. `liveops.Ads` takes `BreakHooks`. Custom `accounts` and `cloudsave` stores must implement the new methods. `save.DirtyState` is deprecated in favor of `QuitGuard`.

None of the 0.4 tags has a GitHub release page, so read the full list in the [NSGo Game changelog](https://github.com/nsgo-dev/nsgo-game/blob/main/CHANGELOG.md), or start at the [NSGo Game home page](/game/).
