import { create } from "zustand";
import {
  contourAt,
  contourLevels,
  hillshade,
  idwGrid,
  type HeightField,
  type Polyline,
} from "hummbl-space";
import { fieldPoints, sceneMarks, type FieldSource, type TerrainMark } from "./marks";

const GRID = 72;
const DEFAULT_SOURCE: FieldSource = "observed";

function relief(source: FieldSource) {
  const marks = sceneMarks(source);
  const field = idwGrid(fieldPoints(marks, source), GRID, GRID);
  const shade = hillshade(field);
  const contours = contourLevels(field.zMin, field.zMax, 7).map((level) => ({
    level,
    lines: contourAt(field, level),
  }));
  return { marks, field, shade, contours };
}

const initial = relief(DEFAULT_SOURCE);

type TerrainState = {
  marks: TerrainMark[];
  field: HeightField;
  shade: Float64Array;
  contours: { level: number; lines: Polyline[] }[];
  selectedId: string | null;
  hoverId: string | null;
  query: string;
  showFurniture: boolean;
  fieldSource: FieldSource;
  select: (id: string | null) => void;
  hover: (id: string | null) => void;
  setQuery: (q: string) => void;
  setShowFurniture: (on: boolean) => void;
  setFieldSource: (source: FieldSource) => void;
};

export const useTerrainStore = create<TerrainState>((set) => ({
  marks: initial.marks,
  field: initial.field,
  shade: initial.shade,
  contours: initial.contours,
  selectedId: null,
  hoverId: null,
  query: "",
  showFurniture: false,
  fieldSource: DEFAULT_SOURCE,
  select: (selectedId) => set({ selectedId }),
  hover: (hoverId) => set({ hoverId }),
  setQuery: (query) => set({ query }),
  setShowFurniture: (showFurniture) => set({ showFurniture }),
  setFieldSource: (fieldSource) => {
    const next = relief(fieldSource);
    set({ fieldSource, showFurniture: fieldSource === "all", ...next });
  },
}));

export function useSelectedMark(): TerrainMark | null {
  return useTerrainStore((s) => s.marks.find((m) => m.id === s.selectedId) ?? null);
}

export function useDrawnMarks(): TerrainMark[] {
  return useTerrainStore((s) =>
    s.showFurniture ? s.marks : s.marks.filter((m) => m.provenance.status === "observed"),
  );
}
