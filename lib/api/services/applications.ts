import "server-only";
import { cache } from "react";
import { serverApi } from "../server-client";
import { ApiClientError, isEndpointMissing } from "../errors";
import { getFeedItemFast } from "./feed";
import {
  hydrateApplications,
  normaliseApplication,
  targetId,
  type ApplicationKind,
  type ApplicationRow,
} from "../applications-shape";

/** Application reads and writes against the backend (/applications, /uploads). */

export type CreateApplicationInput = {
  application_type: ApplicationKind;
  internship_id?: string;
  program_id?: string;
  event_id?: string;
  department?: string;
  location?: string;
  work_mode?: "remote" | "onsite" | "hybrid";
  duration_months?: number;
  expectations?: string;
  comments?: string;
} & SpecApplicationFields;

/**
 * Fields requested in the Oct 2026 backend endpoint request (Applications and
 * uploads) but maybe not deployed yet. createApplication sends them and
 * retries without them if the backend rejects the request; callers also put
 * the same answers in `comments` so nothing is lost meanwhile.
 */
type SpecApplicationFields = {
  level?: string;
  rsvp_status?: string;
  school?: string;
  school_level?: string;
  date_of_birth?: string;
  address?: string;
  domain?: string;
  duration?: string;
  experience_level?: string;
  reason?: string;
  is_paid_acknowledgement?: boolean;
};

const SPEC_APPLICATION_FIELDS: (keyof SpecApplicationFields)[] = [
  "level",
  "rsvp_status",
  "school",
  "school_level",
  "date_of_birth",
  "address",
  "domain",
  "duration",
  "experience_level",
  "reason",
  "is_paid_acknowledgement",
];

/**
 * The signed-in student's applications, newest first. With `withPostings`
 * (default) each row gets its internship / program / event attached.
 */
/**
 * GET /applications, once per request: the layout, Explore, the workspace
 * check and the apply panel all need it, and the backend takes 0.5–1.5 s.
 */
export const fetchMyApplicationRows = cache(async (): Promise<ApplicationRow[]> => {
  const res = await serverApi.get<ApplicationRow[]>("/applications");
  return res.data ?? [];
});

export async function listApplications({ withPostings = true }: { withPostings?: boolean } = {}): Promise<
  ApplicationRow[]
> {
  const data = await fetchMyApplicationRows();
  const rows = withPostings
    ? await hydrateApplications(data, (path, id) => getFeedItemFast(path, id))
    : data.map(normaliseApplication);
  return rows.sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
}

/** The latest application to an internship / program / event, or null. 401 (signed out) → null. */
export async function findApplicationFor(postingId: string): Promise<ApplicationRow | null> {
  try {
    const rows = await listApplications({ withPostings: false });
    return rows.find((row) => targetId(row) === postingId) ?? null;
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) return null;
    throw error;
  }
}

/**
 * The backend emails the student, the company and the Zigex inboxes for each new
 * application. `sendsOwnEmails`: the caller sends those emails itself
 * (app/api/students/applications), so the backend must not send copies.
 */
export async function createApplication(
  input: CreateApplicationInput,
  { sendsOwnEmails = false }: { sendsOwnEmails?: boolean } = {}
): Promise<ApplicationRow> {
  const options = sendsOwnEmails ? { headers: { "X-Zigex-Client": "web" } } : undefined;
  try {
    const res = await serverApi.post<ApplicationRow>("/applications", input, options);
    return res.data;
  } catch (error) {
    const hasSpecFields = SPEC_APPLICATION_FIELDS.some((key) => input[key] !== undefined);
    const rejected =
      error instanceof ApiClientError &&
      (error.status === 422 || (error.status === 400 && !isDuplicate(error)));
    if (!hasSpecFields || !rejected) throw error;

    const legacy = { ...input };
    for (const key of SPEC_APPLICATION_FIELDS) delete legacy[key];
    console.warn(`[applications] backend rejected spec'd fields (${(error as ApiClientError).message}); retrying without them`);
    try {
      const res = await serverApi.post<ApplicationRow>("/applications", legacy, options);
      return res.data;
    } catch (retryError) {
      if (retryError instanceof ApiClientError) {
        console.error(
          `[applications] backend rejected the application: ${retryError.status} ${retryError.message}`,
          JSON.stringify(retryError.body ?? {}).slice(0, 500),
          "sent:",
          JSON.stringify(legacy)
        );
      }
      throw retryError;
    }
  }
}

export async function withdrawApplication(id: string): Promise<ApplicationRow> {
  const res = await serverApi.patch<ApplicationRow>(`/applications/${encodeURIComponent(id)}/withdraw`);
  return res.data;
}

async function toUploadBody(file: File) {
  return { base64: Buffer.from(await file.arrayBuffer()).toString("base64"), mimetype: file.type };
}

/** Accepted by POST /uploads/cv. */
export const CV_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  // Requested in the Oct 2026 backend endpoint request; the backend's error is shown if it still refuses.
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
/** Accepted by POST /uploads/cover-letter/{applicationId}. */
export const COVER_LETTER_MIME_TYPES = ["application/pdf"];

/**
 * Uploads the resume for one application (POST /uploads/resume/{id}, spec'd).
 * Until that ships, replaces the student's profile CV instead.
 */
export async function uploadResume(applicationId: string, file: File) {
  try {
    const res = await serverApi.post<{ key?: string; url?: string }>(
      `/uploads/resume/${encodeURIComponent(applicationId)}`,
      await toUploadBody(file),
      { timeoutMs: 60_000 }
    );
    return res.data;
  } catch (error) {
    if (!isEndpointMissing(error)) throw error;
    return uploadCv(file);
  }
}

/** Replaces the student's profile CV. */
export async function uploadCv(file: File) {
  const res = await serverApi.post<{ key: string; signedUrl: string }>("/uploads/cv", await toUploadBody(file), {
    timeoutMs: 60_000,
  });
  return res.data;
}

export async function uploadCoverLetter(applicationId: string, file: File) {
  const res = await serverApi.post<{ key?: string; url?: string }>(
    `/uploads/cover-letter/${encodeURIComponent(applicationId)}`,
    await toUploadBody(file),
    { timeoutMs: 60_000 }
  );
  return res.data;
}

/** The fields of GET /students/me that the apply flows use (DB column names). */
export type ApplicantProfile = {
  full_name?: string;
  email?: string;
  phone?: string;
  university?: string;
  linkedin_url?: string;
  hard_skills?: string[];
  bio?: string;
  avatar_url?: string;
  [column: string]: any;
};

export async function getApplicantProfile(): Promise<ApplicantProfile | null> {
  try {
    const res = await serverApi.get<ApplicantProfile>("/students/me");
    return res.data ?? null;
  } catch (error) {
    if (error instanceof ApiClientError && (error.status === 401 || error.status === 404)) return null;
    throw error;
  }
}

/**
 * A duplicate application: 409 DUPLICATE_APPLICATION per the spec, or the
 * backend's current 400 whose message says "already" / "duplicate".
 */
function isDuplicate(error: ApiClientError) {
  return (
    error.code === "DUPLICATE_APPLICATION" ||
    error.status === 409 ||
    (error.status === 400 && /already|duplicate/i.test(error.message))
  );
}

/** Turns a backend error into the { error, status } the apply routes return. */
export function applicationErrorResponse(error: unknown, fallback: string) {
  if (error instanceof ApiClientError) {
    return { error: error.message || fallback, status: isDuplicate(error) ? 409 : error.status };
  }
  console.error(fallback, error);
  return { error: fallback, status: 500 };
}
