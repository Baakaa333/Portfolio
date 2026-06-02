/**
 * Renders two-column or multi-column arrays as aligned monospace ASCII tables.
 */
export function renderAsciiTable(headers = [], rows = []) {
  const colCount = headers.length;
  if (colCount === 0) return '';

  const widths = headers.map((h, colIdx) => {
    const cellLengths = rows.map((r) => String(r[colIdx] ?? '').length);
    return Math.max(String(h).length, ...cellLengths);
  });

  const border = `+${widths.map((w) => '-'.repeat(w + 2)).join('+')}+`;
  const formatRow = (cells) =>
    `|${widths
      .map((w, idx) => ` ${String(cells[idx] ?? '').padEnd(w, ' ')} `)
      .join('|')}|`;

  return [border, formatRow(headers), border, ...rows.map(formatRow), border].join('\n');
}