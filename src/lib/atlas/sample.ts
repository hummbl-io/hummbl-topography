import type { AtlasCountry, FamilyId, Region, Scores } from "./types";
import { FAMILIES, topologyIndex } from "./metrics";

const REGION_BASE: Record<Region, Record<FamilyId, number>> = {
  "north-america": {
    perspective: 68,
    inversion: 60,
    composition: 72,
    decomposition: 68,
    recursion: 70,
    systems: 71,
  },
  "central-america": {
    perspective: 64,
    inversion: 62,
    composition: 58,
    decomposition: 52,
    recursion: 60,
    systems: 54,
  },
  "south-america": {
    perspective: 66,
    inversion: 64,
    composition: 58,
    decomposition: 54,
    recursion: 62,
    systems: 56,
  },
  europe: {
    perspective: 72,
    inversion: 62,
    composition: 74,
    decomposition: 80,
    recursion: 76,
    systems: 78,
  },
  africa: {
    perspective: 58,
    inversion: 68,
    composition: 52,
    decomposition: 48,
    recursion: 60,
    systems: 50,
  },
  "middle-east": {
    perspective: 54,
    inversion: 66,
    composition: 62,
    decomposition: 56,
    recursion: 63,
    systems: 64,
  },
  asia: {
    perspective: 58,
    inversion: 54,
    composition: 74,
    decomposition: 70,
    recursion: 78,
    systems: 76,
  },
  oceania: {
    perspective: 68,
    inversion: 56,
    composition: 66,
    decomposition: 64,
    recursion: 68,
    systems: 67,
  },
  polar: {
    perspective: 40,
    inversion: 44,
    composition: 36,
    decomposition: 42,
    recursion: 38,
    systems: 40,
  },
};

/** Hand-tuned G20 / hub nodes so the atlas has readable structure. */
const OVERRIDES: Record<string, Partial<Record<FamilyId, number>>> = {
  "840": { perspective: 71, inversion: 64, composition: 78, decomposition: 74, recursion: 70, systems: 76 },
  "124": { perspective: 72, inversion: 60, composition: 73, decomposition: 72, recursion: 71, systems: 74 },
  "484": { perspective: 65, inversion: 62, composition: 61, decomposition: 54, recursion: 63, systems: 56 },
  "156": { perspective: 52, inversion: 48, composition: 86, decomposition: 80, recursion: 88, systems: 90 },
  "392": { perspective: 61, inversion: 55, composition: 84, decomposition: 88, recursion: 90, systems: 87 },
  "410": { perspective: 58, inversion: 54, composition: 82, decomposition: 84, recursion: 91, systems: 86 },
  "356": { perspective: 66, inversion: 70, composition: 64, decomposition: 58, recursion: 78, systems: 62 },
  "276": { perspective: 70, inversion: 66, composition: 80, decomposition: 86, recursion: 82, systems: 84 },
  "826": { perspective: 74, inversion: 68, composition: 72, decomposition: 76, recursion: 70, systems: 73 },
  "250": { perspective: 73, inversion: 62, composition: 74, decomposition: 80, recursion: 69, systems: 75 },
  "380": { perspective: 70, inversion: 61, composition: 71, decomposition: 74, recursion: 66, systems: 70 },
  "724": { perspective: 69, inversion: 60, composition: 68, decomposition: 72, recursion: 67, systems: 69 },
  "528": { perspective: 72, inversion: 64, composition: 79, decomposition: 83, recursion: 80, systems: 85 },
  "756": { perspective: 69, inversion: 60, composition: 77, decomposition: 85, recursion: 76, systems: 88 },
  "752": { perspective: 76, inversion: 61, composition: 75, decomposition: 81, recursion: 78, systems: 82 },
  "246": { perspective: 74, inversion: 63, composition: 76, decomposition: 82, recursion: 79, systems: 81 },
  "208": { perspective: 73, inversion: 62, composition: 75, decomposition: 80, recursion: 77, systems: 80 },
  "578": { perspective: 75, inversion: 60, composition: 74, decomposition: 79, recursion: 76, systems: 81 },
  "076": { perspective: 68, inversion: 63, composition: 60, decomposition: 55, recursion: 64, systems: 58 },
  "032": { perspective: 67, inversion: 65, composition: 59, decomposition: 57, recursion: 61, systems: 55 },
  "152": { perspective: 66, inversion: 58, composition: 64, decomposition: 62, recursion: 65, systems: 63 },
  "170": { perspective: 64, inversion: 66, composition: 57, decomposition: 53, recursion: 60, systems: 54 },
  "710": { perspective: 64, inversion: 72, composition: 58, decomposition: 60, recursion: 62, systems: 57 },
  "566": { perspective: 60, inversion: 74, composition: 52, decomposition: 48, recursion: 66, systems: 50 },
  "818": { perspective: 58, inversion: 64, composition: 57, decomposition: 54, recursion: 61, systems: 59 },
  "404": { perspective: 61, inversion: 60, composition: 55, decomposition: 50, recursion: 67, systems: 53 },
  "231": { perspective: 57, inversion: 63, composition: 50, decomposition: 47, recursion: 64, systems: 49 },
  "682": { perspective: 48, inversion: 58, composition: 70, decomposition: 55, recursion: 64, systems: 68 },
  "784": { perspective: 54, inversion: 50, composition: 76, decomposition: 62, recursion: 72, systems: 74 },
  "376": { perspective: 67, inversion: 71, composition: 73, decomposition: 78, recursion: 84, systems: 80 },
  "792": { perspective: 59, inversion: 63, composition: 64, decomposition: 61, recursion: 68, systems: 65 },
  "364": { perspective: 51, inversion: 67, composition: 58, decomposition: 60, recursion: 55, systems: 62 },
  "036": { perspective: 70, inversion: 58, composition: 71, decomposition: 73, recursion: 74, systems: 75 },
  "554": { perspective: 73, inversion: 57, composition: 70, decomposition: 72, recursion: 73, systems: 74 },
  "643": { perspective: 50, inversion: 66, composition: 62, decomposition: 70, recursion: 55, systems: 72 },
  "804": { perspective: 63, inversion: 70, composition: 58, decomposition: 61, recursion: 60, systems: 59 },
  "704": { perspective: 55, inversion: 52, composition: 74, decomposition: 60, recursion: 80, systems: 68 },
  "360": { perspective: 62, inversion: 58, composition: 66, decomposition: 52, recursion: 70, systems: 60 },
  "764": { perspective: 60, inversion: 55, composition: 68, decomposition: 58, recursion: 72, systems: 64 },
  "458": { perspective: 57, inversion: 53, composition: 72, decomposition: 64, recursion: 74, systems: 70 },
  "608": { perspective: 64, inversion: 59, composition: 61, decomposition: 54, recursion: 69, systems: 58 },
  "158": { perspective: 63, inversion: 56, composition: 80, decomposition: 78, recursion: 85, systems: 82 },
  "702": { perspective: 64, inversion: 52, composition: 88, decomposition: 86, recursion: 89, systems: 91 },
  "634": { perspective: 50, inversion: 49, composition: 78, decomposition: 60, recursion: 70, systems: 73 },
  "056": { perspective: 71, inversion: 63, composition: 76, decomposition: 81, recursion: 75, systems: 82 },
  "040": { perspective: 70, inversion: 61, composition: 75, decomposition: 80, recursion: 74, systems: 79 },
  "203": { perspective: 68, inversion: 60, composition: 73, decomposition: 78, recursion: 75, systems: 76 },
  "616": { perspective: 66, inversion: 62, composition: 69, decomposition: 73, recursion: 71, systems: 70 },
  "620": { perspective: 69, inversion: 59, composition: 67, decomposition: 70, recursion: 66, systems: 68 },
  "372": { perspective: 74, inversion: 64, composition: 71, decomposition: 73, recursion: 72, systems: 74 },
  "300": { perspective: 67, inversion: 63, composition: 64, decomposition: 68, recursion: 61, systems: 65 },
};

function unit(id: string, salt: string): number {
  let h = 2166136261;
  const s = `${id}:${salt}`;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

function jitter(id: string, salt: string, base: number, spread = 13): number {
  const u = unit(id, salt);
  return Math.round(clamp(base + (u - 0.5) * 2 * spread, 8, 96));
}

export function regionFromCentroid(lon: number, lat: number): Region {
  if (lat < -56) return "polar";
  if (lat > 60 && lon < -20 && lon > -75) return "north-america"; // Greenland
  if (lon >= -170 && lon <= -30 && lat >= 15) return "north-america";
  if (lon >= -92 && lon <= -58 && lat >= 7 && lat < 23) return "central-america";
  if (lon >= -120 && lon <= -50 && lat >= 7 && lat < 18) return "central-america";
  if (lon >= -92 && lon <= -34 && lat < 15) return "south-america";
  if (lat < 12 && lon > 110) return "oceania";
  if (lat < -10 && lon > 110) return "oceania";
  if (lon > 25 && lon < 63 && lat > 12 && lat < 42) return "middle-east";
  if (lon > -18 && lon < 52 && lat < 38) return "africa";
  if (lon > -25 && lon < 40 && lat >= 34) return "europe";
  if (lon > -12 && lon < 32 && lat >= 36 && lat < 72) return "europe";
  return "asia";
}

export function scoresFor(id: string, region: Region): Scores {
  const base = REGION_BASE[region];
  const override = OVERRIDES[id] ?? {};
  const family = {} as Record<FamilyId, number>;
  for (const key of FAMILIES) {
    family[key] = override[key] ?? jitter(id, key, base[key]);
  }
  return { ...family, topology: topologyIndex(family) };
}

export function readingFor(country: AtlasCountry): string {
  const pairs = FAMILIES.map((id) => ({ id, value: country.scores[id] }));
  const high = pairs.reduce((a, b) => (a.value >= b.value ? a : b));
  const low = pairs.reduce((a, b) => (a.value <= b.value ? a : b));
  const labels: Record<FamilyId, string> = {
    perspective: "Perspective",
    inversion: "Inversion",
    composition: "Composition",
    decomposition: "Decomposition",
    recursion: "Recursion",
    systems: "Systems",
  };
  return `${country.name} sits strongest in ${labels[high.id]} (${high.value}) and thinnest in ${labels[low.id]} (${low.value}). Topology index ${country.scores.topology}. Sample signal — v0.0.1 foundation layer.`;
}

export const REGION_LABEL: Record<Region, string> = {
  africa: "Africa",
  asia: "Asia",
  europe: "Europe",
  "north-america": "North America",
  "central-america": "Central America",
  "south-america": "South America",
  "middle-east": "Middle East",
  oceania: "Oceania",
  polar: "Polar",
};
