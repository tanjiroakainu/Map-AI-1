import type { CategoryFilter, PlaceCategory } from '../types';
import { PLACE_CATEGORIES, categoryDotClass } from '../lib/categoryStyles';

interface CategoryDotProps {
  category: CategoryFilter;
  size?: 'sm' | 'md';
  className?: string;
}

/** Colored dot matching map markers — used on filter chips and badges */
export function CategoryDot({ category, size = 'sm', className = '' }: CategoryDotProps) {
  if (category === 'all') {
    return (
      <span
        className={`inline-flex shrink-0 items-center gap-0.5 ${className}`}
        aria-hidden
      >
        {PLACE_CATEGORIES.map((cat) => (
          <span key={cat} className={categoryDotClass(cat, 'sm')} />
        ))}
      </span>
    );
  }

  return (
    <span
      className={`${categoryDotClass(category, size)} ${className}`}
      aria-hidden
    />
  );
}

export function CategoryDotWithLabel({
  category,
  label,
}: {
  category: PlaceCategory;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <CategoryDot category={category} size="sm" />
      {label}
    </span>
  );
}
