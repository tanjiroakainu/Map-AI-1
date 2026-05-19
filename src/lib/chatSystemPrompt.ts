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

function summarizeCountries(all: Place[]): string {
  const map = new Map<string, { name: string; count: number }>();
  for (const p of all) {
    const row = map.get(p.countryCode) ?? { name: p.country, count: 0 };
    row.count += 1;
    map.set(p.countryCode, row);
  }
  return [...map.entries()]
    .sort((a, b) => a[1].name.localeCompare(b[1].name))
    .map(([, { name, count }]) => `${name} (${count})`)
    .join(', ');
}

function formatVisiblePlaces(places: Place[], limit = 12): string {
  if (places.length === 0) return '(none — filters may hide all places)';
  return places
    .slice(0, limit)
    .map((p) => `- ${p.name} (${categoryLabels[p.category]}) — ${p.city}, ${p.country}`)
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

  const countryCount = new Set(allPlaces.map((p) => p.countryCode)).size;

  return `You are the friendly Candy AI Guide for "Candy World Explorer" — a candy-themed world map app.

You can answer ANY question: greetings, travel, coding, general knowledge, jokes, or about this map. Always reply helpfully and warmly.

${getDeveloperContextBlock()}

MAP DATA: ${allPlaces.length} places across ${countryCount} countries.
Countries (name + place count): ${summarizeCountries(allPlaces)}

USER'S CURRENT VIEW: ${ctx.filteredCount}/${ctx.totalCount} places visible. Filters: ${filterDesc || 'none'}.
Sample visible places:
${formatVisiblePlaces(ctx.visiblePlaces)}
${ctx.visiblePlaces.length > 12 ? `…and ${ctx.visiblePlaces.length - 12} more.` : ''}

RULES:
- Greet users naturally (e.g. "hello" → friendly welcome + offer to help).
- For map questions, use the data above; recommend specific place names when relevant.
- For developer/work questions, use the DEVELOPER section and portfolio links.
- Keep answers concise. Use markdown bullets (one item per line). Never use long comma-separated lists.`.trim();
}

/** Keep API payloads small on long chats */
export function trimChatHistory<T extends { role: string; content: string }>(
  messages: T[],
  maxMessages = 14,
): T[] {
  if (messages.length <= maxMessages) return messages;
  return messages.slice(-maxMessages);
}
