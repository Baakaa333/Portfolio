/**
 * Clamps a numeric value to [min, max].
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, Number(value)));
}

/**
 * Linearly interpolates between a and b using t clamped to [0, 1].
 */
export function lerp(a, b, t) {
  const safeT = clamp(t, 0, 1);
  return a + (b - a) * safeT;
}