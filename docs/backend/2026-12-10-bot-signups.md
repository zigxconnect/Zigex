# Bot sign-ups (10 December 2026) — urgent

Bots are creating student accounts with casino ads as names ("🎰100k TL bonusla kasayi bosaltmayi…"). They show up in the student directory to every signed-in student.

## What the student app now does

`POST /api/v1/auth/register/student` through the website is checked before it reaches you (`lib/security/signup-guard.ts`):

- a hidden honeypot field must stay empty;
- `firstName` / `lastName` must be letters only (any alphabet, plus `- ' .`), 2–50 characters (`lib/security/names.ts`);
- Cloudflare Turnstile, when `TURNSTILE_SECRET_KEY` is set;
- at most 10 sign-ups an hour from one IP.

The student directory also hides accounts whose name fails the letters-only rule.

## Why the backend must act too

`https://api.zigexconnect.com/api/v1/auth/register/student` answers anyone on the internet directly (checked 10 December 2026: an empty POST returns `VALIDATION_ERROR`, not a refusal). CORS only stops browsers; a script calls the API directly and skips every check above.

## Requests

1. **Accept student sign-ups only from the student app.** When the request lacks `X-Signup-Key: <secret>`, refuse with 403. The student app sends this header on sign-ups that passed its checks once `BACKEND_SIGNUP_KEY` is set in its `.env`. Use a long random value, shared only between the two servers. (Alternative: verify the Turnstile token yourselves; the app can forward it.)
2. **Validate names on the backend** with the same rule: `^\p{L}[\p{L}\p{M}' .\-’]*$` (Unicode), 2–50 characters, no character repeated 5+ times. Apply it to profile updates too, or bots will sign up with a clean name and then rename.
3. **List only verified students.** `GET /students` (the directory) and search should leave out accounts whose email was never verified.
4. **Delete the existing spam accounts.** For example, students whose `full_name` contains a digit or an emoji, or contains "bonus" / "TL", created recently, with no email verification. Review the list before deleting.
5. **Rate-limit `auth/register/student` per IP** on the backend as well (it already returns `ratelimit-*` headers on some routes). Use the real client IP: the student app forwards `X-Forwarded-For`; trust it only from the student app server's address.
6. **Log sign-ups** (IP, user agent, time) so the next wave can be traced and blocked.
