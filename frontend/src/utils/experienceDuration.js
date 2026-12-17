/**
 * Computes human-readable year spans for experience and education timeline cards.
 */
export function calculateTimelineYears(startYear, endYear = new Date().getFullYear()) {
  const start = Number(startYear);
  const end = Number(endYear);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) {
    return '1 yr';
  }
  const diff = Math.max(1, end - start);
  return diff === 1 ? '1 yr' : `${diff} yrs`;
}