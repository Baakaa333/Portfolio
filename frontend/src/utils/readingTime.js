/**
 * Estimates reading time in whole minutes for cybersecurity lab case studies.
 */
export function estimateReadingMinutes(text = '', wordsPerMinute = 200) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  const wpm = Math.max(60, Number(wordsPerMinute) || 200);
  return Math.max(1, Math.ceil(words / wpm));
}