/**
 * Formats a raw 40-char hex PGP fingerprint into standard 4-char spaced groups.
 */
export function formatPgpFingerprint(rawHex = '') {
  const cleaned = String(rawHex || '')
    .toUpperCase()
    .replace(/[^0-9A-F]/g, '')
    .slice(0, 40);

  if (!cleaned) return 'UNCONFIGURED';
  const groups = cleaned.match(/.{1,4}/g) || [];
  return groups.join(' ');
}