/**
 * Formats an elapsed millisecond delta into a compact relative label.
 */
export function formatRelativeTime(timestampMs, nowMs = Date.now()) {
  const deltaSec = Math.round((Number(nowMs) - Number(timestampMs)) / 1000);
  if (!Number.isFinite(deltaSec)) return 'unknown';
  if (deltaSec < 0) return 'just now';
  if (deltaSec < 5) return 'just now';
  if (deltaSec < 60) return `${deltaSec}s ago`;
  const deltaMin = Math.floor(deltaSec / 60);
  if (deltaMin < 60) return `${deltaMin}m ago`;
  const deltaHr = Math.floor(deltaMin / 60);
  if (deltaHr < 24) return `${deltaHr}h ago`;
  const deltaDay = Math.floor(deltaHr / 24);
  return `${deltaDay}d ago`;
}