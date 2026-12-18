# CLAUDE.md

## Project

**hummbl-topography** — Relief of HUMMBL space. Height is Topology Index. The plane is Composition−Decomposition by Perspective−Inversion. Sample field, not measured terrain. Sibling of hummbl-topology.

## Commands

```powershell
npm ci
npm run dev          # 0.0.0.0:8080
npm run typecheck
npm test
npm run build
```

Node 22+.

## Architecture

- `src/lib/atlas/` — Atlas country furniture and sample data (synthetic)
- `src/` — Canvas UI, terrain rendering, mark wiring
- `scripts/` — Build and utility scripts
- `docs/` — Documentation

## HUMMBL Space Axes

- East (+) = Composition − Decomposition
- North (+) = Perspective − Inversion
- Up = Topology Index (weighted six-family composite)

## Key Conventions

- `src/lib/atlas/sample.ts` is synthetic — say so in all external claims
- Terrain math and mark provenance live in hummbl-space — do not fork them here
- Dual-licensed MIT OR Apache-2.0 (SF-036, copyright Reuben Bowlby)
- Conventional Commits
- Private repo: CI uses `[self-hosted, Linux]`
