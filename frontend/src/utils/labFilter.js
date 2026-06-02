/**
 * Filters cybersecurity lab writeups by classification tier or security tool tag.
 */
export const CLASSIFICATION_LEVELS = Object.freeze([
  'ALL',
  'UNCLASSIFIED',
  'RESTRICTED',
  'CONFIDENTIAL',
]);

export function filterSecurityLabs(labs = [], { classification = 'ALL', tool = '' } = {}) {
  const level = String(classification || 'ALL').trim().toUpperCase();
  const toolNeedle = String(tool || '').trim().toLowerCase();

  return labs.filter((lab) => {
    if (level !== 'ALL' && String(lab?.classification || '').toUpperCase() !== level) {
      return false;
    }
    if (toolNeedle) {
      const matchesTool = (lab?.tools || []).some(
        (t) => String(t).trim().toLowerCase() === toolNeedle
      );
      if (!matchesTool) return false;
    }
    return true;
  });
}