import assert from 'node:assert/strict';
import {
  parseCorsList,
  isHoneypotRoute,
  validateEncryptedContact,
  renderAsciiProgressBar,
} from '../server/utils/requestGuards.js';

assert.deepEqual(parseCorsList('https://baakaa.dev/, https://baakaa.dev'), ['https://baakaa.dev']);
assert.equal(isHoneypotRoute('/.env'), true);
assert.equal(isHoneypotRoute('/api/profile'), false);
assert.equal(
  validateEncryptedContact({
    name: 'Prajwal',
    email: 'prajwal@example.com',
    encryptedMessage: '-----BEGIN PGP MESSAGE-----\nabc\n-----END PGP MESSAGE-----',
  }).ok,
  true
);
assert.equal(renderAsciiProgressBar(80, 10), '[########--]');
console.log('MERN server guard assertions passed.');