/**
 * English / French for the whole site, through Google's website translator.
 * Nothing loads for English visitors: the script is added only when French is
 * chosen, and the choice is the `googtrans` cookie Google itself reads.
 */

export type Language = "en" | "fr";

const COOKIE = "googtrans";
const SCRIPT_ID = "google-translate-script";
const MOUNT_ID = "google_translate_element";

/** The cookie on this host and, on zigexconnect.com, on the parent domain (Google sets both). */
function cookieDomains(): (string | undefined)[] {
  const host = window.location.hostname;
  return host.endsWith("zigexconnect.com") ? [undefined, ".zigexconnect.com"] : [undefined];
}

export function currentLanguage(): Language {
  if (typeof document === "undefined") return "en";
  return /(?:^|;\s*)googtrans=\/en\/fr(?:;|$)/.test(document.cookie) ? "fr" : "en";
}

/** Saves the choice and reloads, so every page starts cleanly in that language. */
export function setLanguage(language: Language) {
  if (language === currentLanguage()) return;
  for (const domain of cookieDomains()) {
    const scope = `; path=/${domain ? `; domain=${domain}` : ""}; SameSite=Lax`;
    document.cookie =
      language === "fr"
        ? `${COOKIE}=/en/fr${scope}; max-age=31536000`
        : `${COOKIE}=${scope}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  }
  window.location.reload();
}

/**
 * Google's translator replaces text nodes, and React then fails when it updates
 * a node that has moved ("Failed to execute 'removeChild'"). These guards make
 * those calls safe; they are the fix the React team points to (react#11538).
 * Applied only while the page is translated.
 */
function guardReactAgainstTranslation() {
  const proto = Node.prototype as Node & { __zigexGuarded?: boolean };
  if (proto.__zigexGuarded) return;
  proto.__zigexGuarded = true;

  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, reference: Node | null): T {
    if (reference && reference.parentNode !== this) return node;
    return insertBefore.call(this, node, reference) as T;
  };
}

type GoogleTranslate = { translate: { TranslateElement: new (options: object, mountId: string) => unknown } };
declare global {
  interface Window {
    google?: GoogleTranslate;
    googleTranslateElementInit?: () => void;
  }
}

/** Starts translating the page into French (call only when French is chosen). */
export function loadTranslator() {
  if (document.getElementById(SCRIPT_ID)) return;
  guardReactAgainstTranslation();

  const mount = document.createElement("div");
  mount.id = MOUNT_ID;
  mount.hidden = true;
  document.body.appendChild(mount);

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate) return;
    new window.google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "fr", autoDisplay: false }, MOUNT_ID);
  };
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}
