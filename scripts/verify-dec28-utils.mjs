import assert from 'node:assert/strict';
import { estimateReadingMinutes } from '../frontend/src/utils/readingTime.js';
import { hexToRgba } from '../frontend/src/utils/hexColorAlpha.js';

assert.equal(estimateReadingMinutes(''), 1);
assert.equal(estimateReadingMinutes(new Array(405).fill('packet').join(' '), 200), 3);
assert.equal(hexToRgba('#f59e0b', 0.4), 'rgba(245, 158, 11, 0.4)');
assert.equal(hexToRgba('invalid', 2), 'rgba(255, 0, 51, 1)');

console.log('Portfolio Dec 27-28 utility smoke tests passed.');