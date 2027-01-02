import assert from 'node:assert/strict';
import { wrapIndex } from '../frontend/src/utils/clampIndex.js';
import { formatNodeLatency } from '../frontend/src/utils/formatLatency.js';
import { buildHealthPayload } from '../server/utils/healthPayload.js';

assert.equal(wrapIndex(-1, 4), 3);
assert.equal(wrapIndex(5, 4), 1);
assert.equal(formatNodeLatency(0.4), '<1 ms');
assert.equal(formatNodeLatency(-5), 'offline');
assert.deepEqual(buildHealthPayload({ dbConnected: true, uptimeSeconds: 42.9 }), {
  status: 'ok',
  storage: 'mongodb',
  uptimeSeconds: 42,
});
console.log('Portfolio PR helper checks passed.');