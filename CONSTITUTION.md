# CONSTITUTION.md — hummbl-topography

**Status:** v0.1
**Steward:** HUMMBL Research Institute
**Approving human:** Reuben Bowlby
**Source of record:** git

## 1. Identity

`hummbl-io/hummbl-topography` — Relief of HUMMBL space. Height is Topology Index. The plane is Composition−Decomposition by Perspective−Inversion. Earth is not the land. Sibling of hummbl-topology.

- **Class:** application
- **Visibility:** public
- **License:** MIT OR Apache-2.0 (SF-036)

## 2. Scope

This constitution operates under the HUMMBL Repo Standard. This constitution may be stricter, never weaker.

## 3. Protected invariants

1. **Synthetic data honesty.** `src/lib/atlas/sample.ts` is synthetic. The interpolated DEM is a sample field. README, UI, and any external claim must say that. Changing interpolation does not create evidence.
2. **HUMMBL space axes.** East = Composition−Decomposition, North = Perspective−Inversion, Up = Topology Index. These axes must not be aliased to lat/lon.
3. **Mark contract.** Terrain math and mark provenance live in hummbl-space. Do not fork them here.
4. **Dual license.** The license is MIT OR Apache-2.0, copyright Reuben Bowlby, per owner license rule SF-036 (hummbl-io/agents#2844, 2026-12-18), which supersedes the prior Apache-2.0-only invariant.
5. **Receipt integrity.** Any KRINEIA chain is append-only and SHA-256-chained.

## 4. Normative files

- `CONSTITUTION.md`
- `KRINEIA.md`
- `AGENTS.md`
- `SECURITY.md`

## 5. Authority

- **Steward:** HUMMBL Research Institute
- **Approving human:** Reuben Bowlby
- **Agent operating contract:** `AGENTS.md`
- **Receipt manifest:** `KRINEIA.md`

## 6. Receipt-triggering changes

- Any edit to `CONSTITUTION.md`, `KRINEIA.md`, `AGENTS.md`, or `SECURITY.md`
- Any change to a protected invariant (Section 3)
- Any release or version bump

## 7. Amendment

Changes to this constitution require: a PR, a KRINEIA receipt, and human approval (Reuben Bowlby).
