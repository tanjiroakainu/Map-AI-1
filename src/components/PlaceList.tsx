import { useEffect, useRef } from 'react';
import type { Place } from '../types';
import { badgeClass, categoryLabels } from '../lib/categoryStyles';
import { CategoryDot } from './CategoryDot';

interface PlaceListProps {
  places: Place[];
  selectedId: string | null;
  onSelect: (place: Place) => void;
  onResetFilters?: () => void;
}

export function PlaceList({
  places,
  selectedId,
  onSelect,
  onResetFilters,
}: PlaceListProps) {
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());

  useEffect(() => {
    if (!selectedId) return;
    const el = itemRefs.current.get(selectedId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selectedId]);

  if (places.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
        <p className="m-0 text-sm text-muted">
          No places match your filters. Try another category or country.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <ul className="m-0 flex-1 list-none overflow-y-auto overscroll-contain p-2 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:p-2 lg:pb-2">
      {places.map((place) => {
        const selected = selectedId === place.id;
        return (
          <li
            key={place.id}
            ref={(node) => {
              if (node) itemRefs.current.set(place.id, node);
              else itemRefs.current.delete(place.id);
            }}
          >
            <button
              type="button"
              onClick={() => onSelect(place)}
              aria-pressed={selected}
              aria-expanded={selected}
              className={`mb-2 flex w-full flex-col gap-1 rounded-xl border-2 bg-white/70 px-3 py-3 text-left transition-colors touch-manipulation active:scale-[0.99] sm:mb-1.5 sm:py-2.5 ${
                selected
                  ? 'border-accent bg-accent-soft/40 ring-2 ring-accent/25'
                  : 'border-transparent active:border-surface-2 sm:hover:border-surface-2'
              }`}
            >
              <span className={badgeClass(place.category)}>
                <CategoryDot category={place.category} size="sm" />
                {categoryLabels[place.category]}
              </span>
              <strong className="text-sm font-semibold leading-snug text-text">
                {place.name}
              </strong>
              <span className="text-xs text-muted">
                {place.city} · {place.country}
              </span>
              {selected && (
                <p className="m-0 mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                  {place.description}
                </p>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
