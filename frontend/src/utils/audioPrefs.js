/**
 * Persists audio effect mute state across page reloads with reduced-motion awareness.
 */
export const AUDIO_MUTE_STORAGE_KEY = 'baakaa.portfolio.audioMuted';

export function readAudioMutedPreference(defaultMuted = false) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return defaultMuted;
    const raw = window.localStorage.getItem(AUDIO_MUTE_STORAGE_KEY);
    if (raw === null) return defaultMuted;
    return raw === 'true';
  } catch {
    return defaultMuted;
  }
}