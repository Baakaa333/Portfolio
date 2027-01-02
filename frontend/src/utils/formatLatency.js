export function formatNodeLatency(ms) {
  const val = Number(ms);
  if (!Number.isFinite(val) || val < 0) return 'offline';
  if (val < 1) return '<1 ms';
  return `${Math.round(val)} ms`;
}