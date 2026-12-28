/**
 * Converts a 6-digit hex color (#rrggbb) and alpha [0..1] into an rgba() CSS value.
 */
export function hexToRgba(hex = '#ff0033', alpha = 1) {
  const clean = String(hex || '').trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(255, 0, 51, ${Math.max(0, Math.min(1, Number(alpha) || 0))})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const a = Math.max(0, Math.min(1, Number(alpha) ?? 1));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}