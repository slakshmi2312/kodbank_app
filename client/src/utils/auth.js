/**
 * Decode JWT payload from cookie (for display only). Does not verify signature.
 */
export function getUsernameFromCookie() {
  try {
    const match = document.cookie.match(/kodbank_token=([^;]+)/);
    if (!match) return null;
    const token = match[1];
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.sub || payload.uname || null;
  } catch {
    return null;
  }
}
