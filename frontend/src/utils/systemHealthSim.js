/**
 * Clamps and formats synthetic system telemetry bars for SystemHealthPane.
 */
export function clampMetricPercent(value, min = 5, max = 96) {
  const num = Number(value);
  if (!Number.isFinite(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export function stepTelemetryMetric(currentPercent = 35, delta = 0) {
  return clampMetricPercent(Number(currentPercent) + Number(delta));
}