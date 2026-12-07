/**
 * One shared opportunity — app/(public)/opportunities/[id]/page.tsx. Public and
 * shareable; a closed one still opens, without the apply button. Anyone can
 * read it, but applying needs an account: signed-out visitors get sign-up.
 */

import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { isUuid } from "@/lib/postings";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { OutsourcedGallery } from "@/components/outsourced/OutsourcedGallery";
import { dayLabel, fundingLabel, placeLabel, typeLabel } from "@/components/outsourced/outsourced-labels";
import { getOutsourced } from "@/lib/api/services/outsourced";
import { breadcrumbLd, jsonLdScript, pageMetadata, plainText } from "@/lib/seo";
import { getOptionalAuth } from "@/lib/utils/auth-context";
import { DETAIL_BAND } from "@/components/feed/board/board-types";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const o = await getOutsourced(id);
  if (!o) return { title: "Opportunity not found" };
  return pageMetadata({ title: o.title, description: plainText(`${typeLabel(o.type) || "Opportunity"} by ${o.organization}, ${placeLabel(o)}. ${o.description ?? ""}`), path: `/opportunities/${encodeURIComponent(o.slug || o.id)}` });
}

export default async function OutsourcedDetailPage({ params }: Props) {
  const { id } = await params;
  const o = await getOutsourced(id);
  if (!o) notFound();
  // Opened by id (an old link or notification): move to the readable address.
  if (isUuid(id) && o.slug) permanentRedirect(`/opportunities/${encodeURIComponent(o.slug)}`);

  const { isAuthenticated } = await getOptionalAuth();
  const next = encodeURIComponent(`/opportunities/${encodeURIComponent(o.slug || o.id)}`);

  const deadline = dayLabel(o.deadline);
  const starts = dayLabel(o.start_date);
  const ends = dayLabel(o.end_date);
  const facts = [
    ["Organiser", o.organization],
    ["Where", placeLabel(o)],
    ["Funding", fundingLabel(o.funding)],
    ["Dates", starts ? (ends && ends !== starts ? `${starts} – ${ends}` : starts) : null],
    ["Apply by", deadline],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    // No side padding of its own on phones: the shell gives 16px, and the picture
    // and DETAIL_BAND sections stretch past it to the screen edges.
    <div className="mx-auto w-full max-w-3xl py-6 sm:px-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbLd([{ name: "More opportunities", path: "/opportunities" }, { name: o.title, path: `/opportunities/${encodeURIComponent(o.slug || o.id)}` }]))} />
      <Link href="/opportunities" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155DFC] hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> More opportunities
      </Link>

      <p className="mt-4 text-sm font-medium text-[#7B869C]">{typeLabel(o.type)}</p>
      <h1 className="mt-1 font-heading text-2xl font-bold leading-tight text-[#0B1B3F] [overflow-wrap:anywhere] sm:text-3xl">{o.title}</h1>

      {o.images && o.images.length > 0 && (
        <div className="mt-4">
          <OutsourcedGallery images={o.images} title={o.title} />
        </div>
      )}

      <section aria-label="Details and how to apply" className={`${DETAIL_BAND} mt-6 sm:mt-5`}>
      <dl className="grid grid-cols-1 gap-3 ring-[#DCE5F5] sm:grid-cols-2 sm:rounded-2xl sm:bg-white sm:p-4 sm:ring-1">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-medium text-[#7B869C]">{label}</dt>
            <dd className="text-[15px] font-medium text-[#0B1B3F]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        {o.is_open && o.apply_url && !isAuthenticated ? (
          // Shared links reach people without an account: they sign up first,
          // then come back here. The organiser's link isn't sent to them at all.
          <div className="grid gap-2 sm:max-w-sm">
            <Link
              href={`/sign-up?next=${next}`}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#155DFC] px-6 font-semibold text-white hover:bg-[#0F3FB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155DFC] focus-visible:ring-offset-2"
            >
              Create an account to apply
            </Link>
            <Link
              href={`/sign-in?next=${next}`}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-white px-6 font-semibold text-[#0B1B3F] ring-1 ring-[#DCE5F5] hover:bg-[#F3F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155DFC]"
            >
              I have an account
            </Link>
            <p className="mt-1 text-center text-[13px] text-[#7B869C]">Free for students. You&apos;ll come back to this page.</p>
          </div>
        ) : o.is_open && o.apply_url ? (
          <>
            <a
              href={o.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#155DFC] px-6 font-semibold text-white hover:bg-[#0F3FB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155DFC] focus-visible:ring-offset-2 sm:w-auto"
            >
              Apply <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        ) : (
          <p className="rounded-xl bg-[#F3F7FF] px-4 py-3 font-semibold text-[#4A5670] ring-1 ring-[#DCE5F5]">
            {o.is_open ? "The organiser hasn't shared an application link yet." : "Applications closed"}
          </p>
        )}
      </div>
      </section>

      <section aria-labelledby="about-title" className={`${DETAIL_BAND} sm:mt-8`}>
        <h2 id="about-title" className="font-heading text-lg font-semibold text-[#0B1B3F]">About this opportunity</h2>
        <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[#1E2A44]">{o.description}</p>
      </section>
    </div>
  );
}
