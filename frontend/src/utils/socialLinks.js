/**
 * Filters valid https:// social profile URLs from PROFILE.meta.
 */
export function extractActiveSocialLinks(meta = {}) {
  const candidates = [
    { id: 'github', label: 'GitHub', url: meta.github },
    { id: 'instagram', label: 'Instagram', url: meta.instagram },
    { id: 'linkedin', label: 'LinkedIn', url: meta.linkedin },
  ];

  return candidates
    .filter((entry) => typeof entry.url === 'string' && entry.url.trim().startsWith('https://'))
    .map((entry) => ({
      ...entry,
      url: entry.url.trim(),
      rel: 'noopener noreferrer',
      target: '_blank',
    }));
}