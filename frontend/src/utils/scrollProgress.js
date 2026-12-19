/**
 * Computes a clamped scroll progress percentage (0..100).
 * Safe when scrollable height is zero or negative.
 */
export function computeScrollProgress(scrollTop, scrollHeight, viewportHeight) {
  const maxScroll = Math.max(0, Number(scrollHeight) - Number(viewportHeight));
  if (maxScroll === 0) return 0;
  const raw = (Number(scrollTop) / maxScroll) * 100;
  if (!Number.isFinite(raw)) return 0;
  return Math.min(100, Math.max(0, Math.round(raw * 100) / 100));
}