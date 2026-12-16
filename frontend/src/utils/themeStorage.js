/**
 * Reads and persists the visitor's preferred interface mode ('clean' | 'hacker').
 */
export const VIEW_MODE_KEY = 'baakaa.portfolio.viewMode';
const VALID_MODES = new Set(['clean', 'hacker']);

export function readStoredViewMode(fallback = 'clean') {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const saved = window.localStorage.getItem(VIEW_MODE_KEY);
    return VALID_MODES.has(saved) ? saved : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredViewMode(mode) {
  if (!VALID_MODES.has(mode)) return false;
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(VIEW_MODE_KEY, mode);
    return true;
  } catch {
    return false;
  }
}