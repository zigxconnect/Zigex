/**
 * Signing in to the Zigex mobile app through this site (Google or email).
 * The app opens /app-sign-in?challenge=…&redirect=…; after the student confirms,
 * the site gets a one-time code from the backend (POST /auth/app-handoff) and
 * sends it back to the app. PKCE: the code only works with a secret that stays
 * on the phone. See ZIGEX-BACKEND src/modules/auth/app-handoff.ts.
 */

/** base64url(sha256(verifier)): always 43 characters. */
export const isChallenge = (value: unknown): value is string => typeof value === "string" && /^[A-Za-z0-9_-]{43}$/.test(value);

/**
 * Only the app may receive the code: its own scheme in store builds, and Expo
 * Go's exp:// address while it is tested on a phone. Nothing else, ever.
 */
export function isAppRedirect(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 200) return false;
  return /^zigex:\/\/auth-callback$/.test(value) || /^exps?:\/\/[A-Za-z0-9.-]+(:\d{2,5})?\/--\/auth-callback$/.test(value);
}

export const withCode = (redirect: string, code: string) => `${redirect}?code=${encodeURIComponent(code)}`;
