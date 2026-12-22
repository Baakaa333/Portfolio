import assert from 'node:assert/strict';
import { computeScrollProgress } from '../frontend/src/utils/scrollProgress.js';
import { countTagFrequency } from '../frontend/src/utils/tagFrequency.js';
import { prefersReducedMotion } from '../frontend/src/utils/reducedMotion.js';
import { formatRelativeTime } from '../frontend/src/utils/relativeTime.js';
import { formatByteSize } from '../frontend/src/utils/byteSize.js';
import { slugify } from '../frontend/src/utils/slugify.js';

assert.equal(computeScrollProgress(500, 1500, 500), 50);
assert.equal(computeScrollProgress(0, 500, 500), 0);
assert.equal(computeScrollProgress(999, 1000, 500), 100);

const freq = countTagFrequency([{ tags: ['React', 'Security'] }, { tags: ['security', 'Node'] }]);
assert.deepEqual(freq, [
  { tag: 'security', count: 2 },
  { tag: 'node', count: 1 },
  { tag: 'react', count: 1 },
]);

assert.equal(prefersReducedMotion(null), false);
assert.equal(prefersReducedMotion({ matchMedia: () => ({ matches: true }) }), true);
assert.equal(formatRelativeTime(1000, 2000), 'just now');
assert.equal(formatRelativeTime(0, 120000), '2m ago');
assert.equal(formatByteSize(0), '0 B');
assert.equal(formatByteSize(2048), '2.0 KB');
assert.equal(slugify('Hello, World! #2026'), 'hello-world-2026');

console.log('verify-dec-utils: all checks passed');