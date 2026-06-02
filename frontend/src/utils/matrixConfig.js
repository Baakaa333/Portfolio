/**
 * Computes balanced MatrixRain glyph column counts across mobile and desktop viewports.
 */
export function computeMatrixColumns(viewportWidth = 1280, fontSizePx = 16, maxColumns = 120) {
  const safeWidth = Math.max(320, Number(viewportWidth) || 1280);
  const safeFont = Math.max(10, Number(fontSizePx) || 16);
  const rawColumns = Math.floor(safeWidth / safeFont);
  return Math.max(16, Math.min(maxColumns, rawColumns));
}