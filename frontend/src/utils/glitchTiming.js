/**
 * Disables rapid glitch flash transitions when prefers-reduced-motion is active.
 */
export function getGlitchTransitionMs(prefersReducedMotion = false, defaultMs = 420) {
  if (prefersReducedMotion) return 0;
  return Math.max(100, Math.min(1200, Number(defaultMs) || 420));
}