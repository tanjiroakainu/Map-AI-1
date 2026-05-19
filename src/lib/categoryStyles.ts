import type { CategoryFilter, PlaceCategory } from '../types';

/** Single source of truth — map dots, filter chips, badges all use these colors */
export const PLACE_CATEGORIES: PlaceCategory[] = [
  'restaurant',
  'hotel',
  'tourist',
  'other',
];

export const CATEGORY_FILTERS: CategoryFilter[] = ['all', ...PLACE_CATEGORIES];

export const categoryLabels: Record<CategoryFilter, string> = {
  all: 'All places',
  restaurant: 'Restaurants',
  hotel: 'Hotels',
  tourist: 'Tourist spots',
  other: 'Other',
};

export const categoryColors: Record<PlaceCategory, string> = {
  restaurant: '#ff6b81',
  hotel: '#a29bfe',
  tourist: '#55efc4',
  other: '#fd79a8',
};

const dotBg: Record<PlaceCategory, string> = {
  restaurant: 'bg-category-restaurant',
  hotel: 'bg-category-hotel',
  tourist: 'bg-category-tourist',
  other: 'bg-category-other',
};

const chipActive: Record<CategoryFilter, string> = {
  all: 'border-transparent bg-accent text-white',
  restaurant: 'border-transparent bg-category-restaurant text-white',
  hotel: 'border-transparent bg-category-hotel text-white',
  tourist: 'border-transparent bg-category-tourist text-white',
  other: 'border-transparent bg-category-other text-white',
};

const badge: Record<PlaceCategory, string> = {
  restaurant: 'bg-category-restaurant/20 text-category-restaurant',
  hotel: 'bg-category-hotel/20 text-category-hotel',
  tourist: 'bg-category-tourist/20 text-category-tourist',
  other: 'bg-category-other/20 text-category-other',
};

const popupBadge: Record<PlaceCategory, string> = {
  restaurant: 'bg-pink-100 text-category-restaurant',
  hotel: 'bg-violet-100 text-category-hotel',
  tourist: 'bg-emerald-100 text-category-tourist',
  other: 'bg-rose-100 text-category-other',
};

export function categoryDotClass(category: PlaceCategory, size: 'sm' | 'md' = 'sm'): string {
  const sizes = {
    sm: 'size-2 shrink-0',
    md: 'size-2.5 shrink-0',
  };
  return `inline-block rounded-full border border-white/90 shadow-sm ${sizes[size]} ${dotBg[category]}`;
}

export function chipClass(cat: CategoryFilter, active: boolean): string {
  const base =
    'inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-surface-2 px-3 py-2 text-xs text-muted transition-colors hover:border-accent-soft hover:text-text cursor-pointer sm:min-h-0 sm:px-2.5 sm:py-1.5 active:scale-[0.97] shadow-sm';
  return active ? `${base} ${chipActive[cat]}` : base;
}

export function badgeClass(category: PlaceCategory): string {
  return `inline-flex items-center gap-1.5 self-start rounded px-1.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide ${badge[category]}`;
}

export function popupBadgeClass(category: PlaceCategory): string {
  return `mb-1 inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[0.65rem] uppercase ${popupBadge[category]}`;
}

/** Leaflet marker HTML — class matches filter dot colors via index.css */
export function markerDotHtml(
  category: PlaceCategory,
  options: { large?: boolean; selected?: boolean } = {},
): string {
  const { large = false, selected = false } = options;
  const lg = large ? ' marker-dot--lg' : '';
  const sel = selected ? ' marker-dot--selected' : '';
  return `<span class="marker-dot marker-dot--${category}${lg}${sel}" aria-hidden="true"></span>`;
}
