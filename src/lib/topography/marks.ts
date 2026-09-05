import { LIVE_COUNTRIES } from "@/lib/atlas/geo";
import type { AtlasCountry } from "@/lib/atlas/types";
import { boundsOf, project, spacePoint, type Projected, type SpaceBounds } from "./project";

export type TerrainMark = AtlasCountry & {
  space: ReturnType<typeof spacePoint>;
  projected: Projected;
};

export function buildMarks(countries: AtlasCountry[] = LIVE_COUNTRIES): {
  marks: TerrainMark[];
  bounds: SpaceBounds;
} {
  const live = countries.filter((c) => !c.isVoid);
  const spaces = live.map((c) => spacePoint(c.scores));
  const bounds = boundsOf(spaces);
  const marks = live.map((c, i) => ({
    ...c,
    space: spaces[i]!,
    projected: project(spaces[i]!, bounds),
  }));
  return { marks, bounds };
}
