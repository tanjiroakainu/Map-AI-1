import L from 'leaflet';
import type { Place } from '../types';
import { markerDotHtml } from '../lib/categoryStyles';

const iconCache = new Map<string, L.DivIcon>();

export function getMarkerIcon(
  category: Place['category'],
  options: { large?: boolean; selected?: boolean } = {},
): L.DivIcon {
  const { large = false, selected = false } = options;
  const key = `${category}-${large ? 'lg' : 'sm'}-${selected ? 'sel' : ''}`;
  let icon = iconCache.get(key);
  if (!icon) {
    const size = large ? 26 : 20;
    icon = L.divIcon({
      className: 'custom-marker',
      html: markerDotHtml(category, { large, selected }),
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2],
    });
    iconCache.set(key, icon);
  }
  return icon;
}
