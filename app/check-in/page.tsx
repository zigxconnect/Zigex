import type { Metadata } from "next";
import AttendanceScanPage from "../attendance/scan/page";

export const metadata: Metadata = { title: "Check in", robots: { index: false, follow: false } };

/** Where supervisors' check-in codes lead: /check-in?c=DAILY-… or LIVE-… */
export default async function CheckInPage(props: { searchParams: Promise<{ c?: string | string[] }> }) {
  const { c } = await props.searchParams;
  return <AttendanceScanPage searchParams={Promise.resolve({ token: Array.isArray(c) ? c[0] : c })} />;
}
