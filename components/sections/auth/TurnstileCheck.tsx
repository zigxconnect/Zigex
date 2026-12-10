"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Whether the bot check is switched on for this build. */
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export type TurnstileHandle = { reset: () => void };

function loadScript(): Promise<void> {
  if ((window as unknown as { turnstile?: Turnstile }).turnstile) return Promise.resolve();
  let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
  if (!script) {
    script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }
  return new Promise((resolve, reject) => {
    script!.addEventListener("load", () => resolve(), { once: true });
    script!.addEventListener("error", () => reject(new Error("Turnstile failed to load")), { once: true });
  });
}

/**
 * Cloudflare Turnstile: confirms a person is signing up, usually without them
 * doing anything (a box to tick appears only when Cloudflare is unsure).
 * Calls onToken with a one-use token, or null when it expires or fails.
 * Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY isn't set.
 */
export const TurnstileCheck = forwardRef<TurnstileHandle, { onToken: (token: string | null) => void; onError?: () => void }>(
  function TurnstileCheck({ onToken, onError }, ref) {
    const box = useRef<HTMLDivElement>(null);
    const widget = useRef<string | null>(null);
    // Latest callbacks without re-rendering the widget.
    const callbacks = useRef({ onToken, onError });
    callbacks.current = { onToken, onError };

    useImperativeHandle(ref, () => ({
      reset() {
        const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
        callbacks.current.onToken(null);
        if (ts && widget.current) ts.reset(widget.current);
      },
    }));

    useEffect(() => {
      if (!TURNSTILE_SITE_KEY) return;
      let cancelled = false;
      loadScript()
        .then(() => {
          const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
          if (cancelled || !ts || !box.current) return;
          widget.current = ts.render(box.current, {
            sitekey: TURNSTILE_SITE_KEY,
            action: "student-signup",
            size: "flexible",
            appearance: "interaction-only",
            callback: (token: string) => callbacks.current.onToken(token),
            "expired-callback": () => callbacks.current.onToken(null),
            "error-callback": () => {
              callbacks.current.onToken(null);
              callbacks.current.onError?.();
            },
          });
        })
        .catch(() => callbacks.current.onError?.());
      return () => {
        cancelled = true;
        const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
        if (ts && widget.current) ts.remove(widget.current);
        widget.current = null;
      };
    }, []);

    if (!TURNSTILE_SITE_KEY) return null;
    return <div ref={box} className="empty:hidden" />;
  }
);
