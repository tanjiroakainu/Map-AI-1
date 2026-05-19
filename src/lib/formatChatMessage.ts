/** Turn dense AI replies (comma-separated countries, etc.) into readable markdown-style text */

const COUNTRY_ITEM_RE = /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9\s.'-]*?)\s*\(([A-Z]{2})\)/g;

function extractCountryItems(text: string): string[] {
  const items: string[] = [];
  let match: RegExpExecArray | null;
  COUNTRY_ITEM_RE.lastIndex = 0;
  while ((match = COUNTRY_ITEM_RE.exec(text)) !== null) {
    items.push(`${match[1].trim()} (${match[2]})`);
  }
  if (items.length < 6) return [];
  const commas = (text.match(/,/g) ?? []).length;
  if (commas < items.length - 2) return [];
  return items;
}

function paragraphToBullets(paragraph: string): string {
  const items = extractCountryItems(paragraph);
  if (items.length === 0) return paragraph;

  let intro = paragraph;
  for (const item of items) {
    intro = intro.replace(item, '');
  }
  intro = intro
    .replace(/:\s*,/g, ':')
    .replace(/,\s*,+/g, ',')
    .replace(/,\s*\.?\s*$/g, '.')
    .replace(/:\s*\.?\s*$/g, '.')
    .replace(/\.\s*\./g, '.')
    .replace(/^[\s,.:]+|[\s,.:]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (intro.endsWith(':')) intro = intro.slice(0, -1).trim();

  const list = items.map((item) => `- ${item}`).join('\n');
  return intro ? `${intro}\n\n${list}` : list;
}

/** Normalize assistant message text before render */
export function formatChatMessage(content: string): string {
  return content
    .trim()
    .split(/\n{2,}/)
    .map((block) => paragraphToBullets(block.trim()))
    .join('\n\n');
}

export type ChatBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

export function parseChatBlocks(content: string): ChatBlock[] {
  const formatted = formatChatMessage(content);
  const blocks: ChatBlock[] = [];
  let listItems: string[] = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems });
      listItems = [];
    }
  };

  for (const line of formatted.split('\n')) {
    const trimmed = line.trim();
    const bullet = trimmed.match(/^[-•*]\s+(.+)$/);
    if (bullet) {
      listItems.push(bullet[1]);
      continue;
    }
    flushList();
    if (trimmed) blocks.push({ type: 'paragraph', text: trimmed });
  }
  flushList();
  return blocks;
}
