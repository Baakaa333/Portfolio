const HONEYPOT_RE = /(\/admin|\/\.env|\/wp-|\/phpmyadmin|\/config|\/\.git|\/etc\/passwd|\/api\/v[0-9])/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function parseCorsList(raw, fallback = ['http://localhost:5173', 'http://127.0.0.1:5173']) {
  const list = String(raw || '')
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter((s) => s.startsWith('http://') || s.startsWith('https://'));
  return list.length > 0 ? [...new Set(list)] : [...fallback];
}

export function isHoneypotRoute(pathname = '') {
  return HONEYPOT_RE.test(String(pathname || ''));
}

export function validateEncryptedContact({ name = '', email = '', encryptedMessage = '' } = {}) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const armor = String(encryptedMessage || '').trim();
  if (cleanName.length < 2 || cleanName.length > 80) return { ok: false, field: 'name' };
  if (!EMAIL_RE.test(cleanEmail)) return { ok: false, field: 'email' };
  if (!armor.startsWith('-----BEGIN PGP MESSAGE-----')) return { ok: false, field: 'encrypted_message' };
  return { ok: true, field: null };
}

export function renderAsciiProgressBar(percent = 0, width = 10) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  const slots = Math.max(4, Math.floor(Number(width) || 10));
  const filled = Math.round((clamped / 100) * slots);
  return `[${'#'.repeat(filled)}${'-'.repeat(slots - filled)}]`;
}