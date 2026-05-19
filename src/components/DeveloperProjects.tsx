import { useMemo, useState } from 'react';
import {
  DEVELOPER_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
} from '../data/developerProjects';
import { DEVELOPER } from '../data/developerContext';

interface DeveloperProjectsProps {
  compact?: boolean;
}

export function DeveloperProjects({ compact = false }: DeveloperProjectsProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEVELOPER_PROJECTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.url.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const grouped = useMemo(() => {
    if (category !== 'all') {
      return [{ cat: category, items: filtered }];
    }
    return PROJECT_CATEGORIES.map((cat) => ({
      cat,
      items: filtered.filter((p) => p.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [filtered, category]);

  return (
    <div className={`flex min-h-0 flex-col ${compact ? '' : 'flex-1'}`}>
      <div className="shrink-0 border-b border-surface-2 px-3 py-3 sm:px-4">
        <h2 className="m-0 text-base font-bold text-text">Developer Projects</h2>
        <p className="mt-0.5 text-xs text-muted">
          {DEVELOPER_PROJECTS.length} mockups by{' '}
          <a
            href={DEVELOPER.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            {DEVELOPER.name}
          </a>
        </p>
        <input
          type="search"
          placeholder="Search projects…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-2 w-full rounded-lg border border-surface-2 bg-bg px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-2 focus:outline-accent"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as ProjectCategory | 'all')}
          className="mt-2 w-full rounded-lg border border-surface-2 bg-bg px-2 py-1.5 text-xs text-text"
        >
          <option value="all">All categories</option>
          {PROJECT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {PROJECT_CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-2 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-2">
        {filtered.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-muted">No projects match your search.</p>
        ) : (
          grouped.map(({ cat, items }) => (
            <section key={cat} className="mb-4">
              <h3 className="mb-1.5 px-1 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
                {PROJECT_CATEGORY_LABELS[cat]}
              </h3>
              <ul className="m-0 list-none space-y-1.5 p-0">
                {items.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg border border-surface-2 bg-bg px-3 py-2.5 transition-colors hover:border-accent hover:bg-accent/5 active:scale-[0.99]"
                    >
                      <span className="block text-sm font-medium text-text">{project.title}</span>
                      {project.description && (
                        <span className="mt-0.5 block text-xs text-muted">{project.description}</span>
                      )}
                      <span className="mt-1 block truncate text-[0.65rem] text-accent/80">
                        {project.url.replace(/^https?:\/\//, '')}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
