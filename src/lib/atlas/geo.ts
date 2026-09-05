import { geoBounds, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type {
  Feature,
  FeatureCollection,
  GeoJsonProperties,
  Geometry,
} from "geojson";
import worldAtlas from "./world-110m.json";
import type { AtlasCountry, MetricId } from "./types";
import { iso3For, nodeId } from "./iso";
import { regionFromCentroid, scoresFor } from "./sample";
import { VOID_FILL, makeColorScale, valuesFor } from "./colors";
import { getScore } from "./metrics";

const VOID_IDS = new Set(["010", "260"]);

export type CountryFeature = Feature<Geometry, GeoJsonProperties>;

type WorldTopology = Topology<{ countries: GeometryCollection }>;

const byId = new Map<string, AtlasCountry>();

function buildAtlas(): { countries: AtlasCountry[]; features: CountryFeature[] } {
  const topo = worldAtlas as unknown as WorldTopology;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    GeoJsonProperties
  >;

  const countries: AtlasCountry[] = [];
  const features: CountryFeature[] = [];

  for (const f of fc.features) {
    if (!f.geometry) continue;
    const name = String(f.properties?.name ?? "Unknown");
    const id = nodeId(f.id as string | number | undefined, name);
    const iso3 = iso3For(f.id as string | number | undefined, name);
    const centroid = geoCentroid(f) as [number, number];
    const b = geoBounds(f);
    const bounds: [[number, number], [number, number]] = [b[0], b[1]];
    const isVoid = VOID_IDS.has(id);
    const region = isVoid ? "polar" : regionFromCentroid(centroid[0], centroid[1]);
    const country: AtlasCountry = {
      id,
      name,
      iso3,
      region,
      centroid,
      bounds,
      isVoid,
      scores: isVoid
        ? {
            perspective: 0,
            inversion: 0,
            composition: 0,
            decomposition: 0,
            recursion: 0,
            systems: 0,
            topology: 0,
          }
        : scoresFor(id, region),
    };
    countries.push(country);
    features.push({
      type: "Feature",
      id,
      geometry: f.geometry,
      properties: {
        id,
        name,
        iso3,
        void: isVoid,
      },
    });
  }

  return { countries, features };
}

const atlas = buildAtlas();
const cachedCountries = atlas.countries;
const cachedFeatures = atlas.features;
for (const c of cachedCountries) byId.set(c.id, c);

export const ALL_COUNTRIES = cachedCountries;
export const LIVE_COUNTRIES = cachedCountries.filter((c) => !c.isVoid);

export function getCountry(id: string): AtlasCountry | undefined {
  return byId.get(id);
}

export function colorizedCollection(metric: MetricId): FeatureCollection<
  Geometry,
  GeoJsonProperties
> {
  const live = LIVE_COUNTRIES;
  const scale = makeColorScale(valuesFor(live, metric));
  return {
    type: "FeatureCollection",
    features: cachedFeatures.map((f) => {
      const id = String(f.properties?.id ?? f.id);
      const country = byId.get(id);
      const fill =
        !country || country.isVoid
          ? VOID_FILL
          : scale.color(getScore(country.scores, metric));
      return {
        ...f,
        id,
        properties: {
          ...f.properties,
          fill,
          value: country && !country.isVoid ? getScore(country.scores, metric) : null,
        },
      };
    }),
  };
}
