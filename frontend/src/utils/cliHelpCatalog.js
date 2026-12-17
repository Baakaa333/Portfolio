/**
 * Structured manual entries for interactive `help` and `man <cmd>` lookups in CLIMode.
 */
export const CLI_MANUAL = Object.freeze({
  whoami: {
    usage: 'whoami',
    summary: 'Display operator identity, alias, location, and active roles.',
  },
  projects: {
    usage: 'projects [--tech=<tag>]',
    summary: 'List featured engineering and infrastructure hardening projects.',
  },
  labs: {
    usage: 'labs [--level=CONFIDENTIAL|RESTRICTED|UNCLASSIFIED]',
    summary: 'Inspect authorized penetration testing and home-lab writeups.',
  },
  skills: {
    usage: 'skills',
    summary: 'Render categorized proficiency bars across mobile and security tools.',
  },
  contact: {
    usage: 'contact',
    summary: 'Open client-side OpenPGP encrypted message channel.',
  },
  clean: {
    usage: 'clean',
    summary: 'Switch from Terminal OS view to the editorial Clean UI skin.',
  },
});

export function lookupCliManual(commandName = '') {
  const key = String(commandName || '').trim().toLowerCase();
  return CLI_MANUAL[key] || null;
}