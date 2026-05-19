import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import type { Place } from '../types';
import { countryCenters } from '../data/countryCenters';
import { PlaceMarker } from './PlaceMarker';
import { MapEmptyState } from './MapEmptyState';

function MapFlyTo({
  center,
  zoom,
}: {
  center: [number, number] | null;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom, { duration: 1.2 });
    }
  }, [center, zoom, map]);

  return null;
}

function MapResizeHandler() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const invalidate = () => {
      map.invalidateSize({ animate: true, pan: false });
    };

    invalidate();
    const t = window.setTimeout(invalidate, 150);

    const ro = new ResizeObserver(() => invalidate());
    ro.observe(container);

    window.addEventListener('orientationchange', invalidate);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', invalidate);
    }

    return () => {
      window.clearTimeout(t);
      ro.disconnect();
      window.removeEventListener('orientationchange', invalidate);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', invalidate);
      }
    };
  }, [map]);

  return null;
}

interface WorldMapProps {
  places: Place[];
  selectedPlace: Place | null;
  selectedCountryCode: string | null;
  onSelectPlace: (place: Place) => void;
  onViewDetails: (place: Place) => void;
  isTouchDevice?: boolean;
  onResetFilters?: () => void;
}

export function WorldMap({
  places,
  selectedPlace,
  selectedCountryCode,
  onSelectPlace,
  onViewDetails,
  isTouchDevice = false,
  onResetFilters,
}: WorldMapProps) {
  const flyTarget = useMemo(() => {
    if (selectedPlace) {
      return {
        center: [selectedPlace.lat, selectedPlace.lng] as [number, number],
        zoom: 12,
      };
    }
    if (selectedCountryCode) {
      const c = countryCenters[selectedCountryCode];
      if (c) {
        return { center: [c.lat, c.lng] as [number, number], zoom: c.zoom };
      }
    }
    return { center: null as [number, number] | null, zoom: 2 };
  }, [selectedPlace, selectedCountryCode]);

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      maxZoom={18}
      className="z-0 h-full w-full touch-pan-x touch-pan-y"
      worldCopyJump
      scrollWheelZoom={!isTouchDevice}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapResizeHandler />
      <MapFlyTo center={flyTarget.center} zoom={flyTarget.zoom} />
      {places.map((place) => (
        <PlaceMarker
          key={place.id}
          place={place}
          selected={selectedPlace?.id === place.id}
          isTouchDevice={isTouchDevice}
          onSelect={onSelectPlace}
          onViewDetails={onViewDetails}
        />
      ))}
      {places.length === 0 && onResetFilters && (
        <MapEmptyState onResetFilters={onResetFilters} />
      )}
    </MapContainer>
  );
}
