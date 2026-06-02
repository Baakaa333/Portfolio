/**
 * Formats simulated 3-hop relay circuits displayed during TorBootSequence.
 */
export const DEFAULT_RELAY_NODES = Object.freeze([
  { hop: 'GUARD', alias: 'himalaya-guard-01', country: 'NP', latencyMs: 14 },
  { hop: 'MIDDLE', alias: 'zurich-core-04', country: 'CH', latencyMs: 68 },
  { hop: 'EXIT', alias: 'reykjavik-exit-02', country: 'IS', latencyMs: 92 },
]);

export function formatCircuitHopLine(node) {
  const hop = String(node?.hop || 'RELAY').padEnd(6, ' ');
  const alias = String(node?.alias || 'unknown-node');
  const country = String(node?.country || 'XX').toUpperCase();
  const latency = Math.max(1, Number(node?.latencyMs) || 10);
  return `[${hop}] ${alias} (${country}) — ${latency}ms`;
}