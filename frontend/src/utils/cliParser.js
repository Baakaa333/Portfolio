/**
 * Tokenizes terminal input strings into command names, positional args, and --flags.
 */
export function parseCliCommand(rawInput = '') {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) {
    return { command: '', args: [], flags: {} };
  }

  const tokens = trimmed.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
  const unquoted = tokens.map((tok) => tok.replace(/^"|"$/g, ''));
  const command = (unquoted[0] || '').toLowerCase();
  const args = [];
  const flags = {};

  for (let i = 1; i < unquoted.length; i += 1) {
    const part = unquoted[i];
    if (part.startsWith('--')) {
      const [key, val] = part.slice(2).split('=');
      flags[key] = val === undefined ? true : val;
    } else if (part.startsWith('-') && part.length > 1) {
      flags[part.slice(1)] = true;
    } else {
      args.push(part);
    }
  }

  return { command, args, flags };
}