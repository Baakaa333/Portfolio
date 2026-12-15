/**
 * Maps numeric proficiency percentages (0-100) to readable mastery badges.
 */
export function getProficiencyLabel(level = 0) {
  const score = Math.max(0, Math.min(100, Number(level) || 0));
  if (score >= 85) return 'Advanced';
  if (score >= 75) return 'Proficient';
  if (score >= 60) return 'Intermediate';
  return 'Foundational';
}

export function sortSkillsDescending(skills = []) {
  return [...skills].sort(
    (a, b) => (Number(b?.level) || 0) - (Number(a?.level) || 0)
  );
}