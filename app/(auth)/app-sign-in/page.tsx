import { redirect } from "next/navigation";
import { getSession } from "@/lib/api/auth";
import { isAppRedirect, isChallenge } from "@/lib/app-handoff";
import { AuthHeader, FormAlert } from "@/components/sections/auth/auth-ui";
import { AppHandoffConfirm } from "@/components/sections/auth/AppHandoffConfirm";

export const metadata = { title: "Sign in to the app", robots: { index: false, follow: false } };

/** Opened by the Zigex mobile app ("Continue with Google" / "Sign in with the website"). */
export default async function AppSignInPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const challenge = params.challenge;
  const target = params.redirect;

  if (!isChallenge(challenge) || !isAppRedirect(target)) {
    return (
      <>
        <AuthHeader title="This link isn't valid" />
        <FormAlert tone="error">Go back to the Zigex app and tap &ldquo;Continue with Google&rdquo; again.</FormAlert>
      </>
    );
  }

  // proxy.ts already sends signed-out visitors to sign in and back; this covers an expired session.
  const session = await getSession();
  if (!session) {
    const back = `/app-sign-in?${new URLSearchParams({ challenge, redirect: target })}`;
    redirect(`/sign-in?next=${encodeURIComponent(back)}`);
  }
  if (session.role !== "student") {
    return (
      <>
        <AuthHeader title="This is a company account" />
        <FormAlert tone="error">The Zigex app is for students. Companies use the Zigex company portal.</FormAlert>
      </>
    );
  }

  return <AppHandoffConfirm email={session.email} challenge={challenge} redirect={target} />;
}
