import "server-only";
import { isPlausibleName } from "./names";

/**
 * Bot checks for POST /api/v1/auth/register/student, run by the passthrough
 * before anything reaches the backend:
 *
 * 1. Honeypot: the form has a hidden "website" field people never see. Bots fill it.
 * 2. Names: letters only (see names.ts). The spam accounts used casino ads as names.
 * 3. Cloudflare Turnstile: when TURNSTILE_SECRET_KEY is set, every sign-up must
 *    carry a token Cloudflare confirms. Without the key this check is off.
 * 4. Rate limit: at most SIGNUPS_PER_IP sign-ups an hour from one address.
 *    Generous, because many students share one address (campus Wi-Fi, mobile carriers).
 *
 * This stops bots that go through the website. The backend is reachable on its
 * own (api.zigexconnect.com), so it must refuse sign-ups that skip these checks:
 * see docs/backend/2026-12-10-bot-signups.md.
 */

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const SIGNUPS_PER_IP = 10;
const WINDOW_MS = 60 * 60 * 1000;

type Refusal = { status: number; code: string; message: string };
export type GuardResult = { ok: true; body: string } | { ok: false; refusal: Refusal };

const refuse = (status: number, code: string, message: string): GuardResult => ({ ok: false, refusal: { status, code, message } });

// One process (PM2 fork mode, one instance), so memory is enough.
const attempts = new Map<string, number[]>();

function overLimit(ip: string, now = Date.now()): boolean {
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  // Keep the map small: forget addresses that have gone quiet.
  if (attempts.size > 5000) {
    for (const [key, times] of attempts) if (times.every((t) => now - t >= WINDOW_MS)) attempts.delete(key);
  }
  return recent.length > SIGNUPS_PER_IP;
}

async function turnstilePasses(token: string, ip: string | null): Promise<boolean> {
  const form = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, { method: "POST", body: form, signal: AbortSignal.timeout(8000) });
    const result = (await res.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    // Closed on failure: a sign-up we can't check is refused, and the person can try again.
    console.error("[signup-guard] Turnstile check failed:", error);
    return false;
  }
}

/**
 * Checks a sign-up request. On success returns the body to forward, without
 * the bot-check fields (the backend's validation doesn't know them).
 * `ip` is the visitor's address as Nginx saw it (X-Real-IP).
 */
export async function guardStudentSignup(raw: ArrayBuffer, ip: string | null): Promise<GuardResult> {
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(raw));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed;
  } catch {
    return refuse(400, "VALIDATION_ERROR", "Sign-up details were missing. Refresh the page and try again.");
  }

  const { website, turnstileToken, ...rest } = body;

  // Honeypot. A plain refusal (not a fake success) so a person whose browser
  // autofilled it by mistake sees why and can retry.
  if (typeof website === "string" && website.trim()) {
    console.warn(`[signup-guard] honeypot filled, ip=${ip ?? "?"}`);
    return refuse(400, "SIGNUP_REFUSED", "We couldn't create this account. Refresh the page and try again.");
  }

  if (!isPlausibleName(rest.firstName as string) || !isPlausibleName(rest.lastName as string)) {
    console.warn(`[signup-guard] implausible name refused, ip=${ip ?? "?"}`);
    return refuse(400, "INVALID_NAME", "Use your real first and last name, with letters only.");
  }

  if (ip && overLimit(ip)) {
    console.warn(`[signup-guard] rate limited, ip=${ip}`);
    return refuse(429, "TOO_MANY_SIGNUPS", "Too many accounts were created from this connection. Try again in an hour.");
  }

  if (process.env.TURNSTILE_SECRET_KEY) {
    if (typeof turnstileToken !== "string" || !turnstileToken || !(await turnstilePasses(turnstileToken, ip))) {
      console.warn(`[signup-guard] Turnstile refused, ip=${ip ?? "?"}`);
      return refuse(400, "CAPTCHA_FAILED", "We couldn't confirm you're a person. Complete the check above the button and try again.");
    }
  }

  return { ok: true, body: JSON.stringify(rest) };
}
