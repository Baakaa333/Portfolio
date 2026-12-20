/**
 * Safely checks whether the user prefers reduced motion.
 * Falls back to false in non-browser environments (SSR / Node tests).
 */
export function prefersReducedMotion(win = typeof window !== 'undefined' ? window : null) {
  if (!win || typeof win.matchMedia !== 'function') return false;
  try {
    return Boolean(win.matchMedia('(prefers-reduced-motion: reduce)')?.matches);
  } catch {
    return false;
  }
}