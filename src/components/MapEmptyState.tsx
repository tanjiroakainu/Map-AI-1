interface MapEmptyStateProps {
  onResetFilters: () => void;
}

export function MapEmptyState({ onResetFilters }: MapEmptyStateProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center p-4">
      <div className="candy-panel pointer-events-auto max-w-sm rounded-2xl border-2 border-surface-2 p-5 text-center shadow-[0_8px_32px_rgba(255,107,157,0.25)]">
        <p className="m-0 text-sm font-semibold text-text">🍭 No sweet spots on the map</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Nothing matches this country or search. Try &quot;All countries&quot; or reset
          filters.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 w-full rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white shadow-md hover:opacity-90 active:scale-[0.98]"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
