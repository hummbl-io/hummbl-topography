# HUMMBL Topography

Relief of Base120 space. **v0.0.1** — sample field, not measured terrain.

This is the sibling of [hummbl-topology](https://github.com/hummbl-io/hummbl-topology) (internal repo — fleet members only). Topology is a graph on the globe (countries as nodes, similarity as edges). Topography is a **surface in HUMMBL space**. Countries are marks on the land; they are not the land.

## Axes

| Axis | Meaning |
|---|---|
| East (+) | Composition − Decomposition |
| North (+) | Perspective − Inversion |
| Up | Topology Index (weighted six-family composite) |

The field is inverse-distance interpolation of those marks, with hillshade and contours. Default view: observed marks only (team + three repos). **Furniture** draws synthetic countries. Turning **Observed land** off rebuilds relief from furniture + observed. Terrain math and the mark contract live in `hummbl-space`.

## Quick start

Node 22+. This repo depends on a sibling checkout of `hummbl-space`
(internal repo) — `package.json`
uses `file:../hummbl-space` and `vite.config.ts` aliases `hummbl-space` to
`../hummbl-space/src/index.ts`, so the two repos must sit side by side.

```powershell
cd $env:USERPROFILE\PROJECTS
# sibling checkouts: hummbl-space next to hummbl-topography
gh repo clone hummbl-io/hummbl-space
git clone https://github.com/hummbl-io/hummbl-topography.git
cd hummbl-topography
npm ci
npm run dev
```

http://127.0.0.1:8080/

```powershell
npm run typecheck
npm test
npm run build
```

## Not this repo

- `hummbl-topology` — choropleth world atlas
- `hummbl-compass` `hummbl-topology.json` — which `hummbl-*` repo a task belongs in

## License

Dual-licensed under MIT OR Apache-2.0 — see [LICENSE](LICENSE), [LICENSE-MIT](LICENSE-MIT), and [LICENSE-APACHE](LICENSE-APACHE).
