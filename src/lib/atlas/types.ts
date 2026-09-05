export type Region =
  | "africa"
  | "asia"
  | "europe"
  | "north-america"
  | "central-america"
  | "south-america"
  | "middle-east"
  | "oceania"
  | "polar";

export type FamilyId =
  | "perspective"
  | "inversion"
  | "composition"
  | "decomposition"
  | "recursion"
  | "systems";

export type MetricId = "topology" | FamilyId;

export type Scores = Record<FamilyId, number> & { topology: number };

export type AtlasCountry = {
  id: string;
  name: string;
  iso3: string;
  region: Region;
  centroid: [number, number];
  bounds: [[number, number], [number, number]];
  isVoid: boolean;
  scores: Scores;
};

export type Neighbor = {
  country: AtlasCountry;
  similarity: number;
};

export type MetricDef = {
  id: MetricId;
  short: string;
  label: string;
  family: FamilyId | null;
  blurb: string;
};
