import type { Place } from '../types';

export interface PlaceFilters {
  continent: string | null;
  countryCode: string | null;
  searchQuery: string;
}

export function filterPlaces(all: Place[], filters: PlaceFilters): Place[] {
  const q = filters.searchQuery.trim().toLowerCase();
  return all.filter((p) => {
    if (filters.continent && p.continent !== filters.continent) return false;
    if (filters.countryCode && p.countryCode !== filters.countryCode) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });
}

export function getCountryOptions(
  all: Place[],
  continent: string | null,
): { code: string; name: string; count: number }[] {
  const pool = continent ? all.filter((p) => p.continent === continent) : all;
  const map = new Map<string, { name: string; count: number }>();
  for (const p of pool) {
    const existing = map.get(p.countryCode);
    if (existing) existing.count += 1;
    else map.set(p.countryCode, { name: p.country, count: 1 });
  }
  return [...map.entries()]
    .map(([code, { name, count }]) => ({ code, name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
