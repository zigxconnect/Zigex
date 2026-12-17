"use client";

import { useState, useTransition } from "react";
import { createAppHandoff } from "@/lib/actions/app-handoff.actions";
import { signOut } from "@/lib/utils/sign-out";
import { AuthFooter, AuthHeader, FormAlert, SubmitButton, authLink } from "./auth-ui";

/**
 * "Continue to the Zigex app as …": the student confirms, so no other app can
 * sign them in silently. Then the browser opens the app with a one-time code.
 */
export function AppHandoffConfirm({ email, challenge, redirect }: { email: string; challenge: string; redirect: string }) {
  const [busy, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [appUrl, setAppUrl] = useState<string | null>(null);

  const confirm = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    start(async () => {
      const result = await createAppHandoff(challenge, redirect);
      if ("error" in result) return setError(result.error);
      setAppUrl(result.url);
      window.location.href = result.url;
    });
  };

  const switchAccount = () => {
    const back = `${window.location.pathname}${window.location.search}`;
    void signOut(`/sign-in?next=${encodeURIComponent(back)}`);
  };

  if (appUrl) {
    return (
      <>
        <AuthHeader title="Opening the Zigex app" description="If the app doesn't open by itself, tap the button." />
        <a href={appUrl} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#155DFC] px-6 text-base font-semibold text-white">
          Open the Zigex app
        </a>
      </>
    );
  }

  return (
    <form onSubmit={confirm} className="grid gap-4">
      <AuthHeader title="Continue to the Zigex app" description={<>You&apos;re signed in as <strong className="text-[#0B1B3F]">{email}</strong>.</>} />
      {error && <FormAlert tone="error">{error}</FormAlert>}
      <SubmitButton busy={busy} busyLabel="Opening the app…">
        Continue to the app
      </SubmitButton>
      <AuthFooter>
        Not you?{" "}
        <button type="button" onClick={switchAccount} className={authLink}>
          Use another account
        </button>
      </AuthFooter>
    </form>
  );
}
