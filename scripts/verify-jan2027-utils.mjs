import assert from 'node:assert/strict';
import { formatYearRange } from '../frontend/src/utils/yearRange.js';

assert.equal(formatYearRange(2023, 2027), '2023–2027');
assert.equal(formatYearRange(2027, 2027), '2027');
console.log('Portfolio Jan 2027 utility check passed.');