import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import type { Place } from '../types';

export function usePlaceExplorer(filteredPlaces: Place[]) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedIndex = useMemo(
    () => (selectedId ? filteredPlaces.findIndex((p) => p.id === selectedId) : -1),
    [filteredPlaces, selectedId],
  );

  const selectedPlace = useMemo(
    () => (selectedIndex >= 0 ? filteredPlaces[selectedIndex] : null),
    [filteredPlaces, selectedIndex],
  );

  useLayoutEffect(() => {
    if (selectedId && selectedIndex < 0) {
      setSelectedId(null);
    }
  }, [selectedId, selectedIndex]);

  const selectPlace = useCallback((place: Place) => {
    setSelectedId(place.id);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedId(null);
  }, []);

  const selectByIndex = useCallback(
    (index: number) => {
      const place = filteredPlaces[index];
      if (place) setSelectedId(place.id);
    },
    [filteredPlaces],
  );

  const selectNext = useCallback(() => {
    if (filteredPlaces.length === 0) return;
    const next =
      selectedIndex < 0 ? 0 : (selectedIndex + 1) % filteredPlaces.length;
    selectByIndex(next);
  }, [filteredPlaces, selectedIndex, selectByIndex]);

  const selectPrev = useCallback(() => {
    if (filteredPlaces.length === 0) return;
    const prev =
      selectedIndex < 0
        ? filteredPlaces.length - 1
        : (selectedIndex - 1 + filteredPlaces.length) % filteredPlaces.length;
    selectByIndex(prev);
  }, [filteredPlaces, selectedIndex, selectByIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearSelection();
        return;
      }
      if (filteredPlaces.length === 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        selectNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        selectPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [clearSelection, selectNext, selectPrev, filteredPlaces.length]);

  return {
    selectedPlace,
    selectedId,
    selectedIndex,
    selectPlace,
    clearSelection,
    selectNext,
    selectPrev,
    hasNext: filteredPlaces.length > 1,
    hasPrev: filteredPlaces.length > 1,
    totalInView: filteredPlaces.length,
  };
}
