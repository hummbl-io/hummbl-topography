import { extent, quantileSorted } from "d3-array";
import { scaleLinear, scaleQuantile } from "d3-scale";
import type { AtlasCountry, MetricId } from "./types";
import { getScore } from "./metrics";

/** Seven-class sequential scale — ink to ice. Keep in sync with `--color-chroma-*`. */
export const CHROMA = [
  "#1a221e",
  "#243830",
  "#2f5346",
  "#3d6e5c",
  "#5b927c",
  "#8eb9a8",
  "#d5ebe2",
] as const;

export const VOID_FILL = "#121410";
export const OCEAN = "#0c0d0b";
export const BORDER = "rgba(236,236,228,0.14)";
export const BORDER_HOVER = "rgba(236,236,228,0.45)";
export const BORDER_SELECTED = "#ecece4";
export const ARC = "#8fafa0";

export type ColorScale = {
  color: (value: number) => string;
  breaks: number[];
  min: number;
  max: number;
  classIndex: (value: number) => number;
};

export function valuesFor(countries: AtlasCountry[], metric: MetricId): number[] {
  return countries.filter((c) => !c.isVoid).map((c) => getScore(c.scores, metric));
}

export function makeColorScale(values: number[]): ColorScale {
  const sorted = [...values].sort((a, b) => a - b);
  const [min = 0, max = 100] = extent(sorted);
  const unique = new Set(sorted).size;

  if (unique < 7 || min === max) {
    const linear = scaleLinear<string, string>()
      .domain([min, max])
      .range([CHROMA[0], CHROMA[6]])
      .clamp(true);
    const breaks = CHROMA.map((_, i) => min + ((max - min) * i) / (CHROMA.length - 1));
    return {
      color: (v) => linear(v),
      breaks,
      min,
      max,
      classIndex: (v) => {
        if (max === min) return 3;
        const t = (v - min) / (max - min);
        return Math.min(6, Math.max(0, Math.floor(t * 7)));
      },
    };
  }

  const quantile = scaleQuantile<string>().domain(sorted).range([...CHROMA]);
  const qBreaks = [min, ...quantile.quantiles(), max];
  return {
    color: (v) => quantile(v),
    breaks: qBreaks,
    min,
    max,
    classIndex: (v) => {
      const c = quantile(v);
      const i = CHROMA.indexOf(c as (typeof CHROMA)[number]);
      return i < 0 ? 0 : i;
    },
  };
}

export function percentile(values: number[], x: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  let lo = 0;
  for (const v of sorted) {
    if (v <= x) lo += 1;
  }
  return Math.round((lo / sorted.length) * 100);
}

export function histogram(values: number[], scale: ColorScale): number[] {
  const bins = CHROMA.map(() => 0);
  for (const v of values) bins[scale.classIndex(v)] += 1;
  return bins;
}

export function quantileLabel(breaks: number[], i: number): string {
  const v = breaks[i];
  if (v == null) return "";
  return String(Math.round(v));
}

/** Quiet no-op so d3-array quantileSorted stays available for later bins. */
export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return quantileSorted(sorted, 0.5) ?? 0;
}
