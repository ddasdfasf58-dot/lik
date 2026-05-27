const SAFE_URL_PROTOCOLS = new Set(["https:", "http:", "mailto:", ""]);

/**
 * Returns the URL only if it uses a safe protocol.
 * Blocks javascript:, data:, vbscript: and other dangerous schemes.
 * Anchor-only refs like "#about" are always allowed.
 */
export function sanitizeUrl(url: string): string {
  if (url.startsWith("#")) return url;

  try {
    const parsed = new URL(url, window.location.origin);
    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) return url;
  } catch {
    // malformed URL — fall through to blocked
  }

  return "#";
}

/**
 * Strips HTML tags and trims whitespace from a string.
 * Use on user-supplied text before any processing.
 */
export function sanitizeText(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}
