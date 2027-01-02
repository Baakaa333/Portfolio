export function buildHealthPayload({ dbConnected = false, uptimeSeconds = 0 } = {}) {
  return {
    status: 'ok',
    storage: dbConnected ? 'mongodb' : 'in-memory-fallback',
    uptimeSeconds: Math.max(0, Math.floor(Number(uptimeSeconds) || 0)),
  };
}