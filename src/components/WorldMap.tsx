import { useEffect, useMemo, useRef } from 'react';
import { CircleMarker, GeoJSON, MapContainer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Layer, PathOptions } from 'leaflet';
import type { Feature, Geometry } from 'geojson';
import type { CountryFeatureProperties, WorldFeatureCollection } from '../data/worldGeo';
import { COUNTRIES, COUNTRY_BY_CCA3 } from '../data/countries';
import type { Country } from '../types';
import type { Theme } from '../hooks/useTheme';

const POLITICAL_COLORS_LIGHT = [
  '#fde68a', // warm amber
  '#bbf7d0', // soft green
  '#fecaca', // soft coral
  '#ddd6fe', // soft lavender
  '#fed7aa', // soft peach
  '#bae6fd', // soft sky
  '#e9d5ff', // soft violet
  '#d9f99d', // soft lime
  '#fbcfe8', // soft pink
  '#99f6e4', // soft teal
];

const POLITICAL_COLORS_DARK = [
  '#5c4d27', // muted amber
  '#264d38', // muted green
  '#5c2d35', // muted coral
  '#3f335c', // muted lavender
  '#5c3e26', // muted peach
  '#25475e', // muted sky
  '#4c2e5c', // muted violet
  '#3b4f26', // muted lime
  '#5c2c44', // muted pink
  '#1f4d4b', // muted teal
];

function hashCode(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function getPoliticalColor(cca3: string | undefined, theme: Theme): string {
  const palette = theme === 'dark' ? POLITICAL_COLORS_DARK : POLITICAL_COLORS_LIGHT;
  if (!cca3) return palette[0];
  return palette[hashCode(cca3) % palette.length];
}

interface WorldMapProps {
  geoData: WorldFeatureCollection;
  theme: Theme;
  /** Highlighted target country (e.g. in capital mode). */
  highlightedCca3?: string;
  /** Wrongly clicked country in location mode. */
  wrongCca3?: string;
  /** Correctly clicked country in location mode. */
  correctCca3?: string;
  /** Whether clicking a polygon should fire onCountryClick. */
  interactive?: boolean;
  /** Whether to auto-zoom/pan to highlightedCca3. */
  focusTarget?: boolean;
  /** Fit bounds to a list of coordinates (e.g. 4 capital pins). */
  focusPoints?: [number, number][];
  /** Show small dots for all capitals on the map. */
  showAllCapitals?: boolean;
  /** 4 clickable capital pins for 'capital-pin' mode. */
  capitalPinOptions?: Country[];
  /** Selected capital pin cca3 (after answering in 'capital-pin' mode). */
  selectedPinCca3?: string | null;
  /** Correct capital pin cca3 (shown after answering in 'capital-pin' mode). */
  correctPinCca3?: string;
  onCountryClick?: (cca3: string) => void;
  onCapitalPinClick?: (cca3: string) => void;
}

function MapResizeFix() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const timer = window.setTimeout(() => {
      map.invalidateSize({ animate: false });
    }, 60);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        map.invalidateSize({ animate: false });
      });
      observer.observe(container);
    }

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [map]);

  return null;
}

function MapFocusController({
  geoData,
  targetCca3,
  enabled,
  focusPoints,
}: {
  geoData: WorldFeatureCollection;
  targetCca3?: string;
  enabled?: boolean;
  focusPoints?: [number, number][];
}) {
  const map = useMap();

  useEffect(() => {
    if (focusPoints && focusPoints.length > 0) {
      const bounds = L.latLngBounds(focusPoints);
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [60, 60], maxZoom: 5, animate: true, duration: 0.5 });
      }
      return;
    }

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
  }, [geoData, map, targetCca3, enabled, focusPoints]);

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
  focusPoints,
  showAllCapitals = true,
  capitalPinOptions,
  selectedPinCca3,
  correctPinCca3,
  onCountryClick,
  onCapitalPinClick,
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
            stroke: '#1e293b',
            highlight: '#3b82f6',
            highlightStroke: '#bfdbfe',
            correct: '#10b981',
            correctStroke: '#a7f3d0',
            wrong: '#ef4444',
            wrongStroke: '#fecaca',
            capitalDot: '#f8fafc',
            capitalDotStroke: '#0f172a',
          }
        : {
            bg: '#cfe8fc',
            stroke: '#64748b',
            highlight: '#2563eb',
            highlightStroke: '#1e3a8a',
            correct: '#10b981',
            correctStroke: '#065f46',
            wrong: '#ef4444',
            wrongStroke: '#991b1b',
            capitalDot: '#1e293b',
            capitalDotStroke: '#ffffff',
          },
    [theme]
  );

  const getStyle = useMemo(() => {
    return (feature?: Feature<Geometry, CountryFeatureProperties>): PathOptions => {
      const cca3 = feature?.properties?.cca3;
      if (cca3 && cca3 === correctCca3) {
        return {
          fillColor: palette.correct,
          fillOpacity: 0.92,
          color: palette.correctStroke,
          weight: 2.2,
        };
      }
      if (cca3 && cca3 === wrongCca3) {
        return {
          fillColor: palette.wrong,
          fillOpacity: 0.88,
          color: palette.wrongStroke,
          weight: 2.2,
        };
      }
      if (cca3 && cca3 === highlightedCca3) {
        return {
          fillColor: palette.highlight,
          fillOpacity: 0.92,
          color: palette.highlightStroke,
          weight: 2.4,
        };
      }
      return {
        fillColor: getPoliticalColor(cca3, theme),
        fillOpacity: theme === 'dark' ? 0.92 : 0.95,
        color: palette.stroke,
        weight: 0.8,
      };
    };
  }, [palette, theme, correctCca3, wrongCca3, highlightedCca3]);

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
            (layer as L.Path).setStyle({ fillOpacity: 0.75, weight: 1.8 });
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

  const highlightedCapitalCountry = highlightedCca3
    ? COUNTRY_BY_CCA3.get(highlightedCca3)
    : undefined;

  const isPinAnswered = Boolean(selectedPinCca3);

  const countryLabelIcons = useMemo(() => {
    if (!capitalPinOptions) return [];
    return COUNTRIES.map((c) => ({
      cca3: c.cca3,
      position: c.latlng,
      icon: L.divIcon({
        className: 'country-label-icon',
        html: `<span class="country-label">${c.nameRu}</span>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      }),
    }));
  }, [capitalPinOptions]);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
      style={{ backgroundColor: palette.bg }}
      aria-label="Интерактивная политическая карта мира"
    >
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={1.5}
        maxZoom={7}
        maxBounds={[
          [-85, -180],
          [85, 180],
        ]}
        maxBoundsViscosity={0.85}
        attributionControl={false}
        className={`h-full w-full ${interactive ? 'cursor-pointer' : 'cursor-grab'}`}
        style={{ backgroundColor: palette.bg }}
      >
        <MapResizeFix />
        <GeoJSON
          ref={(instance) => {
            geoJsonRef.current = instance;
          }}
          data={geoData}
          style={getStyle}
          onEachFeature={onEachFeature}
        />

        {/* Small capital dots for all countries (hidden during 4-pin choice to avoid clutter) */}
        {showAllCapitals &&
          !capitalPinOptions &&
          COUNTRIES.map((c) => {
            const isTarget = c.cca3 === highlightedCca3 || c.cca3 === correctCca3;
            return (
              <CircleMarker
                key={`cap-${c.cca3}`}
                center={c.capitalCoords}
                radius={isTarget ? 4.5 : 2.1}
                pathOptions={{
                  fillColor: isTarget ? '#ef4444' : palette.capitalDot,
                  fillOpacity: isTarget ? 1 : 0.72,
                  color: isTarget ? '#ffffff' : palette.capitalDotStroke,
                  weight: isTarget ? 1.8 : 0.7,
                }}
                interactive={false}
              />
            );
          })}

        {/* Emphasized capital dot for highlighted country in capital mode */}
        {highlightedCapitalCountry && !capitalPinOptions && (
          <CircleMarker
            center={highlightedCapitalCountry.capitalCoords}
            radius={5.5}
            pathOptions={{
              fillColor: '#ef4444',
              fillOpacity: 1,
              color: '#ffffff',
              weight: 2,
            }}
            interactive={false}
          />
        )}

        {/* Country name labels on territories during 'capital-pin' mode */}
        {capitalPinOptions &&
          countryLabelIcons.map((lbl) => (
            <Marker
              key={`lbl-${lbl.cca3}`}
              position={lbl.position}
              icon={lbl.icon}
              interactive={false}
              zIndexOffset={-100}
            />
          ))}

        {/* 4 clickable capital pins for 'capital-pin' mode */}
        {capitalPinOptions &&
          capitalPinOptions.map((c, idx) => {
            const isCorrect = c.cca3 === correctPinCca3;
            const isSelected = c.cca3 === selectedPinCca3;

            let fillColor = '#2563eb';
            const strokeColor = '#ffffff';
            let radius = 9;

            if (isPinAnswered) {
              if (isCorrect) {
                fillColor = '#10b981';
                radius = 11;
              } else if (isSelected) {
                fillColor = '#ef4444';
                radius = 10;
              } else {
                fillColor = '#64748b';
                radius = 7;
              }
            }

            return (
              <CircleMarker
                key={`pin-${c.cca3}`}
                center={c.capitalCoords}
                radius={radius}
                pathOptions={{
                  fillColor,
                  fillOpacity: 0.96,
                  color: strokeColor,
                  weight: 2.5,
                }}
                eventHandlers={{
                  click: () => {
                    if (!isPinAnswered && onCapitalPinClick) {
                      onCapitalPinClick(c.cca3);
                    }
                  },
                }}
              >
                <Tooltip
                  permanent
                  direction="top"
                  offset={[0, -10]}
                  className="country-tooltip"
                >
                  {isPinAnswered ? `${idx + 1}. ${c.capitalRu}` : String(idx + 1)}
                </Tooltip>
              </CircleMarker>
            );
          })}

        <MapFocusController
          geoData={geoData}
          targetCca3={highlightedCca3}
          enabled={focusTarget}
          focusPoints={focusPoints}
        />
      </MapContainer>
    </div>
  );
}
