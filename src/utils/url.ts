const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:'];

/**
 * Returns a link-safe URL, or undefined when the value cannot be trusted.
 * Bare hosts such as "portfolio.com" are upgraded to https.
 */
export function safeUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;

  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    return ALLOWED_PROTOCOLS.includes(url.protocol.toLowerCase()) ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function safeMailto(email: string | undefined): string | undefined {
  const trimmed = email?.trim();
  if (!trimmed || !/^[^\s@,;:<>"'()[\]\\]+@[^\s@,;:<>"'()[\]\\]+\.[^\s@,;:<>"'()[\]\\]+$/.test(trimmed)) {
    return undefined;
  }
  return `mailto:${encodeURIComponent(trimmed).replace(/%40/g, '@')}`;
}
