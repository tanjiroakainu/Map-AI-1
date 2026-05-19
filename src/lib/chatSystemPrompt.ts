import type { Place } from '../types';
import { getDeveloperContextBlock } from '../data/developerContext';
import { categoryLabels } from './categoryStyles';

export interface MapChatContext {
  activeContinent: string | null;
  activeCountryCode: string | null;
  activeCountryName: string | null;
  searchQuery: string;
  filteredCount: number;
  totalCount: number;
  visiblePlaces: Place[];
}

function summarizePlacesByCountry(all: Place[]): string {
  const map = new Map<string, { name: string; count: number; categories: Set<string> }>();
  for (const p of all) {
    const row = map.get(p.countryCode) ?? {
      name: p.country,
      count: 0,
      categories: new Set<string>(),
    };
    row.count += 1;
    row.categories.add(categoryLabels[p.category]);
    map.set(p.countryCode, row);
  }
  return [...map.entries()]
    .sort((a, b) => a[1].name.localeCompare(b[1].name))
    .map(
      ([code, { name, count, categories }]) =>
        `- ${name} (${code}): ${count} place(s) — ${[...categories].join(', ')}`,
    )
    .join('\n');
}

function formatVisiblePlaces(places: Place[], limit = 25): string {
  if (places.length === 0) return '(none — user filters may hide all places)';
  return places
    .slice(0, limit)
    .map(
      (p) =>
        `• ${p.name} [${p.category}] — ${p.city}, ${p.country} (${p.continent}). ${p.description}`,
    )
    .join('\n');
}

export function buildSystemPrompt(ctx: MapChatContext, allPlaces: Place[]): string {
  const filterDesc = [
    ctx.activeContinent ? `continent=${ctx.activeContinent}` : null,
    ctx.activeCountryName
      ? `country=${ctx.activeCountryName} (${ctx.activeCountryCode})`
      : null,
    ctx.searchQuery ? `search="${ctx.searchQuery}"` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return `You are the friendly AI guide for "Candy World Explorer", a candy-themed interactive world map of restaurants, hotels, tourist spots, and landmarks.

${getDeveloperContextBlock()}

MAP DATA (${allPlaces.length} total places in the app):
Countries in the dataset:
${summarizePlacesByCountry(allPlaces)}

USER'S CURRENT MAP VIEW:
- Showing ${ctx.filteredCount} of ${ctx.totalCount} places
- Active filters: ${filterDesc || 'none (all places visible)'}

Places currently visible on the user's map:
${formatVisiblePlaces(ctx.visiblePlaces)}
${ctx.visiblePlaces.length > 25 ? `\n… and ${ctx.visiblePlaces.length - 25} more.` : ''}

RULES:
- Answer questions about countries, cities, and places using the data above.
- For countries in the dataset, recommend specific places by name when relevant.
- For general knowledge (travel tips, history), use your knowledge but note when something is not in the app data.
- Keep answers concise, helpful, and well-formatted.
- You can answer ANY general question, not only map-related ones.
- When discussing the developer, use the DEVELOPER section above.

FORMATTING (required):
- Never write long comma-separated lists (e.g. "France (FR), Germany (DE), …" on one line).
- Use markdown bullets: one item per line starting with "- ".
- For country lists, use a bullet per country: "- Country Name (CODE)".
- Group by continent when listing many countries, with a short heading per continent.
- Use **bold** for important names. Separate sections with blank lines.`.trim();
}
