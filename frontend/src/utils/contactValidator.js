/**
 * Validates visitor name, email, and message length prior to OpenPGP encryption.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactDraft({ name = '', email = '', message = '' } = {}) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanMsg = String(message || '').trim();

  if (cleanName.length < 2 || cleanName.length > 80) {
    return { valid: false, field: 'name', error: 'Name must be between 2 and 80 characters.' };
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return { valid: false, field: 'email', error: 'Please enter a valid email address.' };
  }
  if (cleanMsg.length < 10 || cleanMsg.length > 4000) {
    return {
      valid: false,
      field: 'message',
      error: 'Message must be between 10 and 4,000 characters.',
    };
  }
  return { valid: true, field: null, error: null };
}