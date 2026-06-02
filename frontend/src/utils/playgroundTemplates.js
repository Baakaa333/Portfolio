/**
 * Normalizes CodePlayground snippet languages and display badges.
 */
const LANGUAGE_META = Object.freeze({
  python: { id: 'python', badge: 'Python 3', fileExt: '.py' },
  dart: { id: 'dart', badge: 'Dart / Flutter', fileExt: '.dart' },
  javascript: { id: 'javascript', badge: 'JavaScript (ES2024)', fileExt: '.js' },
});

export function resolvePlaygroundLanguage(rawLanguage = 'javascript') {
  const key = String(rawLanguage || '').trim().toLowerCase();
  return LANGUAGE_META[key] || LANGUAGE_META.javascript;
}