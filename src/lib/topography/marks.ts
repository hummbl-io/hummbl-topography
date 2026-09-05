import {
  OBSERVED_MARKS,
  boundsOf,
  project,
  spacePoint,
  type Mark,
  type Projected,
  type SpaceBounds,
} from "hummbl-space";
import { LIVE_COUNTRIES } from "@/lib/atlas/geo";

export type TerrainMark = Mark & {
  space: ReturnType<typeof spacePoint>;
  projected: Projected;
};

export type FieldSource = "all" | "observed";

const SYNTHETIC: Mark[] = LIVE_COUNTRIES.map((c) => ({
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

export function buildMarks(extra: Mark[] = OBSERVED_MARKS): {
  marks: TerrainMark[];
  bounds: SpaceBounds;
} {
  const all = [...SYNTHETIC, ...extra];
  const spaces = all.map((m) => spacePoint(m.scores));
  const bounds = boundsOf(spaces);
  const marks = all.map((m, i) => ({
    ...m,
    space: spaces[i]!,
    projected: project(spaces[i]!, bounds),
  }));
  return { marks, bounds };
}

export function fieldPoints(marks: TerrainMark[], source: FieldSource): Projected[] {
  const used =
    source === "observed"
      ? marks.filter((m) => m.provenance.status === "observed")
      : marks;
  return used.map((m) => m.projected);
}
