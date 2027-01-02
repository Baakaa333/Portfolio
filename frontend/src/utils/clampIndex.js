export function wrapIndex(index = 0, length = 0) {
  const len = Math.floor(Number(length) || 0);
  if (len <= 0) return 0;
  const idx = Math.floor(Number(index) || 0);
  return ((idx % len) + len) % len;
}