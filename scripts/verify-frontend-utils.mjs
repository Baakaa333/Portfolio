import assert from 'node:assert/strict';
import { parseCliCommand } from '../frontend/src/utils/cliParser.js';
import { pushCommandHistory } from '../frontend/src/utils/cliHistory.js';
import { validateContactDraft } from '../frontend/src/utils/contactValidator.js';
import { formatPgpFingerprint } from '../frontend/src/utils/pgpFingerprint.js';

const parsed = parseCliCommand('projects --tech=Flutter');
assert.equal(parsed.command, 'projects');
assert.equal(parsed.flags.tech, 'Flutter');

const hist = pushCommandHistory(['whoami'], 'whoami');
assert.equal(hist.length, 1);

const draft = validateContactDraft({
  name: 'Prajwal',
  email: 'prajwal@example.com',
  message: 'Hello from automated utility check!',
});
assert.equal(draft.valid, true);

assert.equal(formatPgpFingerprint('a1b2c3d4e5f6'), 'A1B2 C3D4 E5F6');
console.log('Portfolio frontend utility smoke tests passed.');