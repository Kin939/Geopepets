import { useEffect, useMemo, useRef } from 'react';
import { GeoJSON, MapContainer, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Layer, PathOptions } from 'leaflet';
import type { Feature, Geometry } from 'geojson';
import type { CountryFeatureProperties, WorldFeatureCollection } from '../data/worldGeo';
import { COUNTRY_BY_CCA3 } from '../data/countries';
import type { Theme } from '../hooks/useTheme';

interface WorldMapProps {
  geoData: WorldFeatureCollection;
  theme: Theme;
  /** Highlighted target country (e.g. in capital mode, or after clicking in location mode). */
  highlightedCca3?: string;
  /** Wrongly clicked country in location mode. */
  wrongCca3?: string;
  /** Correctly clicked country in location mode. */
  correctCca3?: string;
  /** Whether clicking a polygon should fire onCountryClick. */
  interactive?: boolean;
  /** Whether to auto-zoom/pan to highlightedCca3. */
  focusTarget?: boolean;
  onCountryClick?: (cca3: string) => void;
}

function MapFocusController({
  geoData,
  targetCca3,
  enabled,
}: {
  geoData: WorldFeatureCollection;
  targetCca3?: string;
  enabled?: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    if (!enabled) {
      map.setView([20, 10], 2, { animate: true, duration: 0.4 });
      return;
    }
    if (!targetCca3) return;
    const feat = geoData.features.find((f) => f.properties?.cca3 === targetCca3);
    if (feat) {
      const layer = L.geoJSON(feat);
      const bounds = layer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 5, animate: true, duration: 0.5 });
        return;
      }
    }
    const country = COUNTRY_BY_CCA3.get(targetCca3);
    if (country) {
      map.setView(country.latlng, 4, { animate: true, duration: 0.5 });
    }
  }, [geoData, map, targetCca3, enabled]);

  return null;
}

export function WorldMap({
  geoData,
  theme,
  highlightedCca3,
  wrongCca3,
  correctCca3,
  interactive = false,
  focusTarget = false,
  onCountryClick,
}: WorldMapProps) {
  const geoJsonRef = useRef<L.GeoJSON | null>(null);
  const onClickRef = useRef(onCountryClick);
  onClickRef.current = onCountryClick;
  const interactiveRef = useRef(interactive);
  interactiveRef.current = interactive;

  const palette = useMemo(
    () =>
      theme === 'dark'
        ? {
            bg: '#0f172a',
            fill: '#334155',
            stroke: '#1e293b',
            highlight: '#3b82f6',
            highlightStroke: '#93c5fd',
            correct: '#10b981',
            correctStroke: '#6ee7b7',
            wrong: '#ef4444',
            wrongStroke: '#fca5a5',
          }
        : {
            bg: '#dbeafe',
            fill: '#f8fafc',
            stroke: '#94a3b8',
            highlight: '#2563eb',
            highlightStroke: '#1e40af',
            correct: '#10b981',
            correctStroke: '#047857',
            wrong: '#ef4444',
            wrongStroke: '#b91c1c',
          },
    [theme]
  );

  const getStyle = useMemo(() => {
    return (feature?: Feature<Geometry, CountryFeatureProperties>): PathOptions => {
      const cca3 = feature?.properties?.cca3;
      if (cca3 && cca3 === correctCca3) {
        return {
          fillColor: palette.correct,
          fillOpacity: 0.9,
          color: palette.correctStroke,
          weight: 2,
        };
      }
      if (cca3 && cca3 === wrongCca3) {
        return {
          fillColor: palette.wrong,
          fillOpacity: 0.85,
          color: palette.wrongStroke,
          weight: 2,
        };
      }
      if (cca3 && cca3 === highlightedCca3) {
        return {
          fillColor: palette.highlight,
          fillOpacity: 0.9,
          color: palette.highlightStroke,
          weight: 2,
        };
      }
      return {
        fillColor: palette.fill,
        fillOpacity: 1,
        color: palette.stroke,
        weight: 0.8,
      };
    };
  }, [palette, correctCca3, wrongCca3, highlightedCca3]);

  useEffect(() => {
    if (geoJsonRef.current) {
      geoJsonRef.current.setStyle(getStyle);
    }
  }, [getStyle]);

  const onEachFeature = useMemo(() => {
    return (feature: Feature<Geometry, CountryFeatureProperties>, layer: Layer) => {
      const cca3 = feature.properties?.cca3;
      const country = cca3 ? COUNTRY_BY_CCA3.get(cca3) : undefined;
      if (!country) return;

      layer.on({
        mouseover: () => {
          if (interactiveRef.current && 'setStyle' in layer) {
            (layer as L.Path).setStyle({ fillOpacity: 0.8, weight: 1.8 });
          }
        },
        mouseout: () => {
          if (geoJsonRef.current) {
            geoJsonRef.current.resetStyle(layer);
          }
        },
        click: () => {
          if (interactiveRef.current && cca3 && onClickRef.current) {
            onClickRef.current(cca3);
          }
        },
      });
    };
  }, []);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
      style={{ backgroundColor: palette.bg }}
      aria-label="Интерактивная карта мира"
    >
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={1.5}
        maxZoom={7}
        worldCopyJump
        attributionControl={false}
        className={`h-full w-full ${interactive ? 'cursor-pointer' : 'cursor-grab'}`}
        style={{ backgroundColor: palette.bg }}
      >
        <GeoJSON
          ref={(instance) => {
            geoJsonRef.current = instance;
          }}
          data={geoData}
          style={getStyle}
          onEachFeature={onEachFeature}
        />
        <MapFocusController
          geoData={geoData}
          targetCca3={highlightedCca3}
          enabled={focusTarget}
        />
      </MapContainer>
    </div>
  );
}
