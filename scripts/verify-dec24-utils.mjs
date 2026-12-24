import assert from 'node:assert/strict';
import { serializeQueryParams } from '../frontend/src/utils/queryParams.js';
import { copyTextSafely } from '../frontend/src/utils/clipboardCopy.js';
import { clamp, lerp } from '../frontend/src/utils/mathUtils.js';

assert.equal(serializeQueryParams({ q: 'react', empty: '', skip: null }), '?q=react');
assert.equal(serializeQueryParams({}), '');
assert.equal(await copyTextSafely('hello', null), false);
assert.equal(clamp(15, 0, 10), 10);
assert.equal(clamp(-3, 0, 10), 0);
assert.equal(lerp(10, 20, 0.5), 15);
assert.equal(lerp(10, 20, 2), 20);

console.log('verify-dec24-utils: all checks passed');