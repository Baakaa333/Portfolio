/**
 * Generates themed CVE-style advisory metadata for the developer dossier download card.
 */
export function buildCveResumeHeader({
  year = 2026,
  sequence = 3330,
  alias = 'baakaa',
  cvssScore = 9.8,
} = {}) {
  const paddedSeq = String(Math.max(1, Math.floor(sequence))).padStart(4, '0');
  const clampedScore = Math.max(0, Math.min(10, Number(cvssScore) || 0)).toFixed(1);
  return {
    advisoryId: `CVE-${year}-${paddedSeq}`,
    operatorAlias: String(alias || 'baakaa').toUpperCase(),
    severityBadge: Number(clampedScore) >= 9.0 ? 'CRITICAL_TALENT' : 'HIGH_IMPACT',
    cvssScore: clampedScore,
  };
}