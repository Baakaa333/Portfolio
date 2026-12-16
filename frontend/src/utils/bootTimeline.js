/**
 * Scales bootloader line delays when prefers-reduced-motion is enabled.
 */
export function resolveBootStepDelay(baseMs = 180, prefersReducedMotion = false) {
  const safeBase = Math.max(0, Number(baseMs) || 0);
  if (prefersReducedMotion) {
    return Math.min(20, Math.floor(safeBase * 0.1));
  }
  return safeBase;
}