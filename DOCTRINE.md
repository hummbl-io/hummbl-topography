# DOCTRINE.md — hummbl-topography

**Status:** v0.1
**Steward:** HUMMBL Research Institute

## 1. Thesis

hummbl-topography renders the relief of HUMMBL space. Height is Topology Index; the plane is Composition−Decomposition by Perspective−Inversion. Countries are marks on the land; they are not the land. The core bet is that HUMMBL space can be visualized as a surface (topography) rather than just a graph (topology), with inverse-distance interpolation of marks and hillshade.

## 2. Conceptual vocabulary

- **Topography** — a surface in HUMMBL space (not a geographic globe).
- **Topology Index** — weighted six-family composite score; the height axis.
- **Mark contract** — six Base120 family scores plus provenance; lives in hummbl-space.
- **Observed marks** — team + three repos; default view.
- **Furniture** — synthetic countries drawn on the surface.
- **Inverse-distance interpolation** — method for computing the DEM from marks.

## 3. Design principles

1. **Honesty.** The field is synthetic. Say so.
2. **HUMMBL space axes.** East = Composition−Decomposition, North = Perspective−Inversion, Up = Topology Index.
3. **No forking.** Terrain math and mark provenance live in hummbl-space.

## 4. Boundaries

hummbl-topography renders the surface; it does not define the mark contract (hummbl-space), claim the field is measured, put marks on a geographic globe, or merge with compass.

## 5. Open questions

- When should observed marks expand beyond team + three repos?
- How should the interpolation handle sparse mark density?
