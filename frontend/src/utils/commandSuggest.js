/**
 * Provides prefix tab-completion and Levenshtein-lite typo hints for terminal commands.
 */
export const REGISTERED_COMMANDS = Object.freeze([
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'labs',
  'education',
  'experience',
  'contact',
  'clear',
  'sudo',
  'clean',
]);

export function completeCommandPrefix(prefix = '', commands = REGISTERED_COMMANDS) {
  const needle = String(prefix || '').trim().toLowerCase();
  if (!needle) return [];
  return commands.filter((cmd) => cmd.startsWith(needle));
}