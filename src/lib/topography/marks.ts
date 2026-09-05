import {
  OBSERVED_MARKS,
  layoutCatalog,
  type FieldSource,
  type Mark,
  type Projected,
  type SpacePoint,
} from "hummbl-space";
import { LIVE_COUNTRIES } from "@/lib/atlas/geo";

export type { FieldSource };

export type TerrainMark = Mark & {
  space: SpacePoint;
  projected: Projected;
};

const FURNITURE: Mark[] = LIVE_COUNTRIES.map((c) => ({
  id: `country:${c.id}`,
  kind: "country" as const,
  name: c.name,
  scores: c.scores,
  provenance: {
    status: "synthetic" as const,
    source: "src/lib/atlas/sample.ts",
    asOf: "2026-09-05",
    notes: `iso3=${c.iso3}; furniture on the land, not observed national scores`,
  },
}));

export const CATALOG: Mark[] = [...FURNITURE, ...OBSERVED_MARKS];

export function sceneMarks(source: FieldSource): TerrainMark[] {
  return layoutCatalog(CATALOG, source).map((row) => ({
    ...row.mark,
    space: row.space,
    projected: row.projected,
  }));
}

export function fieldPoints(marks: TerrainMark[], source: FieldSource): Projected[] {
  const used =
    source === "observed"
      ? marks.filter((m) => m.provenance.status === "observed")
      : marks;
  return used.map((m) => m.projected);
}
