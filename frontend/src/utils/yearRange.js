export function formatYearRange(startYear = 2023, currentYear = 2027) {
  const start = Math.floor(Number(startYear) || 2023);
  const end = Math.max(start, Math.floor(Number(currentYear) || start));
  return start === end ? `${start}` : `${start}–${end}`;
}