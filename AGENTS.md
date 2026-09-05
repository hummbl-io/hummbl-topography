# AGENTS.md — hummbl-topography

## Project

**hummbl-topography** — relief of HUMMBL space (Option C). Height is Topology Index. The plane is Composition−Decomposition by Perspective−Inversion. Earth is not the land.

Sibling of `hummbl-topology` (graph on the globe). Not `hummbl-compass`’s ecosystem map.

## Scope

- In scope: canvas UI, atlas country furniture (`src/lib/atlas/`), wiring to `hummbl-space`.
- Terrain math and mark provenance live in `hummbl-space`. Do not fork them here.
- Out of scope: claiming the field is measured; putting this on a geographic globe; merging with compass; adding auth.

## Honesty

`src/lib/atlas/sample.ts` is synthetic. The interpolated DEM is a **sample field**. README, UI, and any external claim must say that. Changing interpolation does not create evidence.

## Commands

```powershell
npm ci
npm run dev          # 0.0.0.0:8080
npm run typecheck
npm test
npm run build
```

Private repo: CI uses `[self-hosted, Linux]`. Conventional Commits. Branch `type/agent/short-desc`.

## Verification

1. `npm run typecheck` and `npm test` pass.
2. UI changes: open the terrain, switch a mark, confirm axes still read as HUMMBL space (not lat/lon).
