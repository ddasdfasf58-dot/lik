const SAFE_URL_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

/**
 * Returns the URL only if it uses a safe protocol.
 * Blocks javascript:, data:, vbscript: and other dangerous schemes.
 * Anchor-only refs like "#about" and relative paths are allowed.
 */
export function sanitizeUrl(url: string): string {
  const trimmed = url.trim();

  if (trimmed.startsWith("#") || trimmed === "") return trimmed;

  try {
    const base =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : "http://localhost";
    const parsed = new URL(trimmed, base);

    if (SAFE_URL_PROTOCOLS.has(parsed.protocol)) return url;
  } catch {
    // malformed — block
  }

  return "#";
}

/**
 * Regex that matches an HTML/XML tag, correctly skipping `>` chars
 * inside quoted attribute values (both single and double quotes).
 *
 *  <            — opening bracket
 *  (?:          — repeat any of:
 *    [^>"']     —   chars that aren't > " or '
 *    |"[^"]*"   —   a double-quoted string
 *    |'[^']*'   —   a single-quoted string
 *  )*
 *  >            — closing bracket
 */
const HTML_TAG_RE = /<(?:[^>"']|"[^"]*"|'[^']*')*>/g;

/**
 * Strips all HTML/XML tags from a string, including tags with
 * nested `<`/`>` inside quoted attribute values.
 * Runs iteratively to catch residual markup from malformed input.
 */
export function sanitizeText(input: string): string {
  let text = input;
  let prev: string;

  do {
    prev = text;
    text = text.replace(HTML_TAG_RE, "");
  } while (text !== prev);

  return text.trim();
}
