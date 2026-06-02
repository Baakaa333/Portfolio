/**
 * Immutable helpers for managing interactive CLI command history navigation.
 */
export function pushCommandHistory(history = [], rawCommand = '', maxEntries = 50) {
  const cleaned = String(rawCommand || '').trim();
  if (!cleaned) return [...history];

  const deduped =
    history[history.length - 1] === cleaned ? [...history] : [...history, cleaned];
  const cap = Math.max(1, Number(maxEntries) || 50);
  return deduped.length > cap ? deduped.slice(deduped.length - cap) : deduped;
}

export function getHistoryEntryAtOffset(history = [], offsetFromEnd = 0) {
  if (!Array.isArray(history) || history.length === 0) return '';
  const clamped = Math.max(0, Math.min(history.length - 1, Number(offsetFromEnd) || 0));
  return history[history.length - 1 - clamped] || '';
}