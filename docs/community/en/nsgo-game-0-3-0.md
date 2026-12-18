---
title: "NSGo Game 0.3.0: One game Command, Clearer Package Names & Leaner Downloads"
description: Size checks, project file checks and wire codecs move into the game command, packages that shadowed the standard library are renamed, and the module download shrinks by about 14.6 MB.
date: 2026-11-28
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.3.0"
tags: [release, nsgo-game, cli, packages, pathfinding]
---

NSGo Game 0.3.0 is a cleanup release ahead of wider adoption: separate tools fold into the `game` command, packages get names that say what they do and stop shadowing the standard library, large packages split along clear lines, and the module download gets about 14.6 MB smaller.

## What's New

### One `game` Command for Project Tooling
- `game size` checks a built package, WebAssembly binary, Android AAB or APK, or iOS IPA against its size budget.
- `game project` checks, formats and syncs a project's `game.yaml` with `check`, `fmt`, `sync` and `targets`.
- `game wire` generates and verifies the Go and TypeScript codecs of `*.wire.yaml` schemas, and works in `go generate`.
- All three run as `go tool game ...` and exit with 1 on failure and 2 on a wrong call, like every other `game` command.

### Package Names That Say What They Are
Packages that shadowed the standard library are renamed: `debug` becomes `gamedebug`, `online/accounts/token` becomes `authtoken`, and `plugin` becomes `gameplugin`. Others get clearer names: `vehicle3d` for the 3D raycast car, `postfx` for full-frame shader passes, `gameserver` for dedicated servers, and `atlaspack` for the atlas packer.

### Focused Packages
- Pathfinding moves out of `ai` into `pathfind`, 3D navigation out of `world3d` into `pathfind3d`, and 3D cover generation into `ai/cover3d`.
- The Yarn dialogue runtime gets its own `dialogue` package, and `perf` splits into `mempool` and `spatial`.
- `online/cloudsave` no longer pulls in a database driver: SQLite and Postgres stores live in `sqlitestore` and `pgstore`.

### New Pathfinding Helpers
`pathfind.NavMesh.AppendSamples` places deterministic sample points on a navigation mesh, on a grid or at polygon centroids, and `pathfind.NavMeshQuery.PathLength` measures the path between two points without allocating after warm-up.

### Lighter Module and Tidier Examples
- **Smaller download**: The pixelfx parity references move into their own test module, cutting about 14.6 MB from the module download.
- **Examples**: Every example now uses one `dev.nsgo.game.examples.<directory>` application ID, and the visual-novel sample is now `examples/observatory`.
- **Templates**: New projects require the first tag with this layout, so they build against the packages the docs describe.

## Upgrade Notes

- **Retired commands**: Replace `cmd/sizecheck`, `cmd/gameproject` and `cmd/gamewire` with `go tool game size`, `go tool game project` and `go tool game wire`; `-check` now goes before the `game project` verb.
- **Renamed and moved packages**: Update imports for `gamedebug`, `authtoken`, `gameplugin`, `vehicle3d`, `postfx`, `gameserver`, `atlaspack`, `pathfind`, `pathfind3d`, `dialogue`, `mempool`, `spatial`, and the `tooling/refs` and `tooling/playtest` moves.
- **Cloud saves and cover points**: Call `sqlitestore.Open` or `pgstore.Open` instead of `sqlstore.OpenSQLite`/`OpenPostgres`, and `cover3d.FromWorld` instead of `World.GenerateCoverPoints`.

See the full changelog in the [GitHub v0.3.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.3.0), or start from the [NSGo Game home page](/game/).
