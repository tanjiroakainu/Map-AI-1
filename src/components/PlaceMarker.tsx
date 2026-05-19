import { useEffect, useRef } from 'react';
import { Marker, Popup } from 'react-leaflet';
import type { Marker as LeafletMarker } from 'leaflet';
import type { Place } from '../types';
import { popupBadgeClass } from '../lib/categoryStyles';
import { CategoryDot } from './CategoryDot';
import { getMarkerIcon } from './mapIcons';

interface PlaceMarkerProps {
  place: Place;
  selected: boolean;
  isTouchDevice: boolean;
  onSelect: (place: Place) => void;
  onViewDetails: (place: Place) => void;
}

export function PlaceMarker({
  place,
  selected,
  isTouchDevice,
  onSelect,
  onViewDetails,
}: PlaceMarkerProps) {
  const markerRef = useRef<LeafletMarker>(null);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    if (selected) {
      marker.openPopup();
    } else {
      marker.closePopup();
    }
  }, [selected]);

  return (
    <Marker
      ref={markerRef}
      position={[place.lat, place.lng]}
      icon={getMarkerIcon(place.category, {
        large: isTouchDevice || selected,
        selected,
      })}
      eventHandlers={{
        click: () => onSelect(place),
      }}
      zIndexOffset={selected ? 1000 : 0}
    >
      <Popup className="responsive-popup" minWidth={200} maxWidth={300}>
        <div className="min-w-0 max-w-[min(280px,85vw)] p-0.5">
          <strong className="mb-1 block text-sm leading-snug">{place.name}</strong>
          <span className={popupBadgeClass(place.category)}>
            <CategoryDot category={place.category} size="sm" />
            {place.category}
          </span>
          <p className="my-1 text-sm text-gray-700">
            {place.city}, {place.country}
          </p>
          <p className="mb-2 line-clamp-3 text-xs leading-relaxed text-gray-600">
            {place.description}
          </p>
          <button
            type="button"
            onClick={() => onViewDetails(place)}
            className="w-full rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white hover:opacity-90 active:scale-[0.98]"
          >
            View full details
          </button>
        </div>
      </Popup>
    </Marker>
  );
}
