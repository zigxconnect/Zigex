const PORTAL = "https://company.zigexconnect.com";

/**
 * The company and supervisor portal (separate app since the admin split).
 * admin.zigexconnect.com no longer exists: a setting that still says so, or has
 * a stray space, must not break every company link on the site.
 */
export function portalUrl(setting: string | undefined): string {
  const url = (setting ?? "").trim().replace(/\/+$/, "");
  return !/^https?:\/\/\S+$/.test(url) || url === "https://admin.zigexconnect.com" ? PORTAL : url;
}

export const ADMIN_APP_URL = portalUrl(process.env.NEXT_PUBLIC_ADMIN_APP_URL);
