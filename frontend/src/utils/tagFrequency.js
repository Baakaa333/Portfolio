/**
 * Counts normalized tag occurrences across project or lab items.
 * Returns entries sorted by descending count, then alphabetically.
 */
export function countTagFrequency(items = [], key = 'tags') {
  const counts = new Map();
  for (const item of items) {
    const tags = Array.isArray(item?.[key]) ? item[key] : [];
    for (const rawTag of tags) {
      const tag = String(rawTag || '').trim().toLowerCase();
      if (!tag) continue;
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}