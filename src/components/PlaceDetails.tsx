import type { Place } from '../types';
import { badgeClass, categoryLabels } from '../lib/categoryStyles';
import { CategoryDot } from './CategoryDot';

interface PlaceDetailsProps {
  place: Place;
  index?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose?: () => void;
  showNavigation?: boolean;
  compact?: boolean;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
      <dt className="shrink-0 text-[0.65rem] font-medium uppercase tracking-wider text-muted sm:w-24">
        {label}
      </dt>
      <dd className="m-0 text-sm text-text">{value}</dd>
    </div>
  );
}

export function PlaceDetails({
  place,
  index,
  total,
  onPrev,
  onNext,
  onClose,
  showNavigation = true,
  compact = false,
}: PlaceDetailsProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
  const position = `${place.lat.toFixed(4)}°, ${place.lng.toFixed(4)}°`;

  return (
    <article className={compact ? 'text-sm' : ''}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h2
            id="detail-title"
            className="m-0 text-base font-semibold leading-snug sm:text-lg"
          >
            {place.name}
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            {place.city}, {place.country}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-lg text-text hover:bg-bg active:scale-95"
          >
            ×
          </button>
        )}
      </div>

      <span className={`mt-2 inline-flex ${badgeClass(place.category)}`}>
        <CategoryDot category={place.category} size="sm" />
        {categoryLabels[place.category]}
      </span>

      <p className="mt-3 text-sm leading-relaxed text-muted">{place.description}</p>

      <dl className="mt-4 space-y-2.5 border-t border-surface-2 pt-4">
        <DetailRow label="Continent" value={place.continent} />
        <DetailRow label="Country" value={`${place.country} (${place.countryCode})`} />
        <DetailRow label="City" value={place.city} />
        <DetailRow label="Coordinates" value={position} />
        <DetailRow label="Place ID" value={place.id} />
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
        >
          Open in Maps
        </a>
        {showNavigation && onPrev && onNext && (total ?? 0) > 1 && (
          <div className="flex gap-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous place"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-surface-2 bg-bg px-3 text-sm text-text hover:border-muted active:scale-[0.98]"
            >
              ←
            </button>
            <span className="flex min-h-10 items-center px-1 text-xs text-muted">
              {(index ?? 0) + 1} / {total}
            </span>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next place"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-surface-2 bg-bg px-3 text-sm text-text hover:border-muted active:scale-[0.98]"
            >
              →
            </button>
          </div>
        )}
      </div>

      <p className="mt-3 text-[0.65rem] text-muted">
        Tip: use ← → arrow keys to browse places · Esc to close
      </p>
    </article>
  );
}
