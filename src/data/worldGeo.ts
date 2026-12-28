import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { COUNTRY_BY_CCN3, COUNTRY_BY_NAME_EN } from './countries';

export interface CountryFeatureProperties {
  name?: string;
  cca3?: string;
}

export type CountryFeature = Feature<Geometry, CountryFeatureProperties>;
export type WorldFeatureCollection = FeatureCollection<Geometry, CountryFeatureProperties>;

/**
 * Natural Earth 50m TopoJSON lacks Tuvalu (ccn3 798). We append a small
 * clickable polygon around Funafuti so all 196 countries are represented.
 */
const TUVALU_FALLBACK_FEATURE: CountryFeature = {
  type: 'Feature',
  id: '798',
  properties: { name: 'Tuvalu', cca3: 'TUV' },
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [178.7, -8.9],
        [179.7, -8.9],
        [179.7, -8.1],
        [178.7, -8.1],
        [178.7, -8.9],
      ],
    ],
  },
};

let cachedPromise: Promise<WorldFeatureCollection> | null = null;

export function resolveCca3(f: Feature<Geometry, { name?: string }>): string | undefined {
  const rawId = f.id !== undefined ? String(f.id).padStart(3, '0') : '';
  if (rawId) {
    const byId = COUNTRY_BY_CCN3.get(rawId);
    if (byId) return byId.cca3;
  }
  const name = f.properties?.name?.toLowerCase();
  if (name) {
    const byName = COUNTRY_BY_NAME_EN.get(name);
    if (byName) return byName.cca3;
  }
  return undefined;
}

/**
 * Unwrap antimeridian-crossing rings (e.g. Russia, Fiji, USA/Aleutians) so
 * consecutive longitudes never jump by >180°, eliminating horizontal SVG stripes.
 */
function unwrapRing(ring: number[][]): number[][] {
  if (ring.length === 0) return ring;
  const out: number[][] = [[ring[0][0], ring[0][1]]];
  for (let i = 1; i < ring.length; i += 1) {
    let lon = ring[i][0];
    const lat = ring[i][1];
    const prevLon = out[i - 1][0];
    while (lon - prevLon > 180) lon -= 360;
    while (lon - prevLon < -180) lon += 360;
    out.push([lon, lat]);
  }
  return out;
}

function fixAntimeridian(geometry: Geometry): Geometry {
  if (geometry.type === 'Polygon') {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map(unwrapRing),
    };
  }
  if (geometry.type === 'MultiPolygon') {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map((poly) => poly.map(unwrapRing)),
    };
  }
  return geometry;
}

export function loadWorldGeoJson(): Promise<WorldFeatureCollection> {
  if (cachedPromise) return cachedPromise;

  cachedPromise = fetch('/world-50m.json')
    .then((res) => {
      if (!res.ok) throw new Error(`Не удалось загрузить карту (${res.status})`);
      return res.json() as Promise<Topology<{ countries: GeometryCollection<{ name?: string }> }>>;
    })
    .then((topology) => {
      const geo = feature(topology, topology.objects.countries) as unknown as WorldFeatureCollection;
      const hasTuvalu = geo.features.some((f) => String(f.id).padStart(3, '0') === '798');
      const features: CountryFeature[] = geo.features.map((f) => ({
        ...f,
        geometry: fixAntimeridian(f.geometry),
        properties: {
          ...f.properties,
          cca3: resolveCca3(f),
        },
      }));
      if (!hasTuvalu) {
        features.push(TUVALU_FALLBACK_FEATURE);
      }
      return {
        type: 'FeatureCollection',
        features,
      };
    });

  return cachedPromise;
}
