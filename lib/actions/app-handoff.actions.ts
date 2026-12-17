"use server";

import { getSession } from "@/lib/api/auth";
import { ApiClientError } from "@/lib/api/errors";
import { serverApi } from "@/lib/api/server-client";
import { isAppRedirect, isChallenge, withCode } from "@/lib/app-handoff";

/** After the student confirms: a one-time code for the app, as the address that opens it. */
export async function createAppHandoff(challenge: string, redirect: string): Promise<{ url: string } | { error: string }> {
  if (!isChallenge(challenge) || !isAppRedirect(redirect)) return { error: "This link isn't valid. Go back to the app and try again." };
  const session = await getSession();
  if (!session) return { error: "You've been signed out. Sign in again, then continue." };
  if (session.role !== "student") return { error: "That account belongs to a company. The Zigex app is for students." };
  try {
    const res = await serverApi.post<{ code: string }>("/auth/app-handoff", { challenge });
    return { url: withCode(redirect, res.data.code) };
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) return { error: "You've been signed out. Sign in again, then continue." };
    if (error instanceof ApiClientError && error.status === 429) return { error: "Too many attempts. Wait a minute, then try again." };
    return { error: "We couldn't reach Zigex. Check your connection and try again." };
  }
}
