const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

/**
 * Formats a non-negative byte count into a human-readable label.
 */
export function formatByteSize(bytes, decimals = 1) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value <= 0) return '0 B';
  const index = Math.min(
    UNITS.length - 1,
    Math.floor(Math.log(value) / Math.log(1024)),
  );
  if (index === 0) return `${Math.round(value)} B`;
  const scaled = value / Math.pow(1024, index);
  return `${scaled.toFixed(Math.max(0, decimals))} ${UNITS[index]}`;
}