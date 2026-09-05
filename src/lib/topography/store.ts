import { create } from "zustand";
import { buildMarks, type TerrainMark } from "./marks";
import { idwGrid, type HeightField } from "./field";
import { contourAt, contourLevels, type Polyline } from "./contour";
import { hillshade } from "./hillshade";

const GRID = 72;
const built = buildMarks();
const field = idwGrid(
  built.marks.map((m) => m.projected),
  GRID,
  GRID,
);
const shade = hillshade(field);
const contours = contourLevels(field.zMin, field.zMax, 7).map((level) => ({
  level,
  lines: contourAt(field, level),
}));

type TerrainState = {
  marks: TerrainMark[];
  field: HeightField;
  shade: Float64Array;
  contours: { level: number; lines: Polyline[] }[];
  selectedId: string | null;
  hoverId: string | null;
  query: string;
  select: (id: string | null) => void;
  hover: (id: string | null) => void;
  setQuery: (q: string) => void;
};

export const useTerrainStore = create<TerrainState>((set) => ({
  marks: built.marks,
  field,
  shade,
  contours,
  selectedId: null,
  hoverId: null,
  query: "",
  select: (selectedId) => set({ selectedId }),
  hover: (hoverId) => set({ hoverId }),
  setQuery: (query) => set({ query }),
}));

export function useSelectedMark(): TerrainMark | null {
  return useTerrainStore((s) => s.marks.find((m) => m.id === s.selectedId) ?? null);
}
