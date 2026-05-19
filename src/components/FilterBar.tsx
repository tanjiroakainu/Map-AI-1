const selectClass =
  'w-full min-h-11 rounded-xl border-2 border-surface-2 bg-white/80 px-3 py-2.5 text-base text-text touch-manipulation focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent sm:min-h-0 sm:px-2 sm:py-1.5 sm:text-xs';

interface FilterBarProps {
  continents: string[];
  activeContinent: string | null;
  onContinentChange: (continent: string | null) => void;
  countries: { name: string; code: string; count: number }[];
  activeCountryCode: string | null;
  onCountryChange: (code: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  stats: { total: number; shown: number };
  compact?: boolean;
  onResetFilters?: () => void;
}

export function FilterBar({
  continents,
  activeContinent,
  onContinentChange,
  countries,
  activeCountryCode,
  onCountryChange,
  searchQuery,
  onSearchChange,
  stats,
  compact = false,
  onResetFilters,
}: FilterBarProps) {
  return (
    <header
      className={`shrink-0 border-b border-surface-2 ${
        compact
          ? 'px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4'
          : 'px-3 pb-3 pt-4 sm:px-4 sm:pb-4 sm:pt-5 lg:px-4'
      }`}
    >
      <div>
        <h1 className="m-0 truncate text-lg font-bold tracking-tight sm:text-xl">
          🍭 Candy World Explorer
        </h1>
        <p className="mt-0.5 text-xs text-muted">
          {stats.shown} of {stats.total} sweet spots worldwide
        </p>
      </div>

      <div className="mt-3 sm:mt-3.5">
        <label htmlFor="search" className="sr-only">
          Search places
        </label>
        <input
          id="search"
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search name, city, country…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full min-h-11 rounded-xl border-2 border-surface-2 bg-white/80 px-3 py-2.5 text-base text-text placeholder:text-muted focus:outline-2 focus:outline-offset-1 focus:outline-accent sm:min-h-0 sm:py-2 sm:text-sm"
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-4 sm:grid-cols-2">
        <div>
          <label htmlFor="continent" className="mb-1 block text-[0.7rem] text-muted">
            Continent
          </label>
          <select
            id="continent"
            className={selectClass}
            value={activeContinent ?? ''}
            onChange={(e) =>
              onContinentChange(e.target.value === '' ? null : e.target.value)
            }
          >
            <option value="">All continents</option>
            {continents.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="country" className="mb-1 block text-[0.7rem] text-muted">
            Country
          </label>
          <select
            id="country"
            className={selectClass}
            value={activeCountryCode ?? ''}
            onChange={(e) =>
              onCountryChange(e.target.value === '' ? null : e.target.value)
            }
          >
            <option value="">All countries</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>
        </div>
      </div>

      {stats.shown === 0 && (
        <div className="mt-3 rounded-xl border-2 border-accent-soft bg-accent-soft/30 px-3 py-2.5">
          <p className="m-0 text-xs text-text/90">
            No sweet spots match these filters. Try another country, continent, or search.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-2 text-xs font-medium text-accent hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>
      )}
    </header>
  );
}
