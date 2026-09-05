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

export type { FamilyId, MetricDef, MetricId, Scores } from "hummbl-space";
import type { Scores } from "hummbl-space";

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
