/**
 * Attempts to copy text using the Async Clipboard API with a safe boolean result.
 */
export async function copyTextSafely(text, nav = typeof navigator !== 'undefined' ? navigator : null) {
  if (!nav?.clipboard || typeof nav.clipboard.writeText !== 'function') {
    return false;
  }
  try {
    await nav.clipboard.writeText(String(text ?? ''));
    return true;
  } catch {
    return false;
  }
}