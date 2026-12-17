/**
 * Appends incoming live stream lines while capping memory usage to maxLines.
 */
export function appendStreamLine(lines = [], nextLine = '', maxLines = 80) {
  const cap = Math.max(10, Number(maxLines) || 80);
  const updated = [...lines, String(nextLine ?? '')];
  return updated.length > cap ? updated.slice(updated.length - cap) : updated;
}