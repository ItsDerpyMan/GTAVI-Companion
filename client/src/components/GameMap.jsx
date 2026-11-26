import { useCallback, useState } from 'react';
import Map, { Layer, NavigationControl, Source } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

// Self-contained dark Vice City basemap style (no API key required)
const BASE_MAP_STYLE = {
  version: 8,
  name: 'Vice City Dark',
  sources: {},
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        'background-color': '#12131f',
      },
    },
  ],
};

// Placeholder landmass & roads so the map looks clear even without external tiles
const PLACEHOLDER_LAND = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Vice Beach' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-80.15, 25.75],
            [-80.11, 25.75],
            [-80.11, 25.81],
            [-80.15, 25.81],
            [-80.15, 25.75],
          ],
        ],
      },
    },
  ],
};

const BUILDING_EXTRUSION_LAYER = {
  id: 'buildings-3d',
  type: 'fill-extrusion',
  paint: {
    'fill-extrusion-color': ['coalesce', ['get', 'color'], '#5D549C'],
    'fill-extrusion-height': [
      'interpolate',
      ['linear'],
      ['zoom'],
      13.5,
      0,
      15.5,
      ['get', 'height'],
    ],
    'fill-extrusion-base': 0,
    'fill-extrusion-opacity': 0.9,
  },
};

export default function GameMap({ buildings, onSelectBuilding }) {
  const [viewState, setViewState] = useState({
    longitude: -80.13,
    latitude: 25.78,
    zoom: 14.5,
    pitch: 45,
    bearing: -15,
  });

  const handleMove = useCallback((evt) => {
    const next = evt.viewState;
    // Automatically ease pitch between 2D (zoom <= 13.5) and 3D (zoom >= 15.5)
    const targetPitch =
      next.zoom <= 13.5
        ? 0
        : next.zoom >= 15.5
          ? 55
          : ((next.zoom - 13.5) / 2) * 55;

    setViewState({
      ...next,
      pitch: Math.max(next.pitch, targetPitch),
    });
  }, []);

  const handleClick = useCallback(
    (evt) => {
      const feature = evt.features?.[0];
      if (feature?.layer?.id === 'buildings-3d') {
        onSelectBuilding?.(feature.properties);
      } else {
        onSelectBuilding?.(null);
      }
    },
    [onSelectBuilding]
  );

  return (
    <Map
      {...viewState}
      onMove={handleMove}
      onClick={handleClick}
      interactiveLayerIds={buildings ? ['buildings-3d'] : []}
      mapStyle={BASE_MAP_STYLE}
      style={{ width: '100%', height: '100%' }}
      maxPitch={70}
    >
      <NavigationControl position="bottom-right" />

      <Source id="landmass" type="geojson" data={PLACEHOLDER_LAND}>
        <Layer
          id="land-fill"
          type="fill"
          paint={{ 'fill-color': '#1d1e2c' }}
        />
        <Layer
          id="land-outline"
          type="line"
          paint={{ 'line-color': '#FF2D55', 'line-width': 2 }}
        />
      </Source>

      {buildings && (
        <Source id="buildings" type="geojson" data={buildings}>
          <Layer {...BUILDING_EXTRUSION_LAYER} />
        </Source>
      )}
    </Map>
  );
}
