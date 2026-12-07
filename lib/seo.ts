import type { Metadata } from "next";
import type { BoardItem } from "@/components/feed/board/board-types";
import { FOUNDED, FOUNDER, FOUNDER_SENTENCE, TAGLINE, type Faq } from "@/lib/about-zigex";
import { townOf } from "@/lib/places";

/** The public address of this deployment (production or development). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://zigexconnect.com").replace(/\/$/, "");
export const SITE_NAME = "Zigex";
export const SITE_DESCRIPTION =
  `${TAGLINE}. Find internships, training programs and events in Bamenda and across Cameroon, free for students.`;

/**
 * Title, description, canonical address, Open Graph and X tags in one go, so
 * a page never shows another page's share text (child pages otherwise inherit
 * the root layout's og:title). Setting openGraph
 * drops the root's share image, so it is named here; pages with an
 * opengraph-image file of their own pass ownImage.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  ownImage?: boolean;
}): Metadata {
  const images = ownImage ? undefined : [{ url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Zigex: internships, programs and events in Cameroon" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type, locale: "en_US", ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}

/** Plain text from an HTML description, for meta descriptions and structured data. */
export function plainText(html: unknown, max = 160): string {
  if (typeof html !== "string") return "";
  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

// ---------------------------------------------------------------------------
// Structured data (schema.org JSON-LD): lets Google show internships in job
// search, events with dates, and the site name and search box in results.

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["ZIGEX", "Zigex Connect", "zigexconnect.com"],
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    slogan: TAGLINE,
    // Search engines and AI assistants mix Zigex up with companies that have similar names.
    disambiguatingDescription: "Internship and career platform in Bamenda, Cameroon (zigexconnect.com). Not related to ZIGExN of Japan and Vietnam or Zigzex of India.",
    sameAs: ["https://github.com/zigxconnect"],
    audience: [{ "@type": "Audience", audienceType: "Students and recent graduates in Cameroon" }, { "@type": "BusinessAudience", audienceType: "Companies and training centres in Cameroon that take interns" }],
    description: `${SITE_DESCRIPTION} ${FOUNDER_SENTENCE}`,
    foundingDate: FOUNDED,
    foundingLocation: { "@type": "Place", name: "Bamenda, Cameroon" },
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER.name,
      jobTitle: FOUNDER.jobTitle,
      url: `${SITE_URL}${FOUNDER.profilePath}`,
      sameAs: FOUNDER.links,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mawa, Mile 6 Nkwen",
      addressLocality: "Bamenda",
      addressRegion: "North West",
      addressCountry: "CM",
    },
    contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "zigexconnect.com@gmail.com", telephone: "+237650146590" },
    areaServed: { "@type": "Country", name: "Cameroon" },
    knowsAbout: ["Internships in Cameroon", "Internships in Bamenda", "Training programs", "Student events", "Internship management software", "Training centre management", "Intern attendance tracking", "Internship fee tracking", "Recruiting interns in Cameroon"],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: TAGLINE,
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/feed?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleLd(a: { title: string; description: string; path: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: `${SITE_URL}${a.path}`,
    mainEntityOfPage: `${SITE_URL}${a.path}`,
    dateModified: a.updated,
    inLanguage: "en",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** Where a page sits in the site ("Zigex › Internships in Bamenda"), shown by Google instead of the address. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: SITE_NAME, path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${SITE_URL}${t.path}` })),
  };
}

/** Only for questions shown on the same page. */
export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** The company portal as a product, with what it does, for searches like "internship management software". */
export function companySoftwareLd(features: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Zigex for companies",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/for-companies`,
    description: "Internship and training management software for companies and training centres in Cameroon.",
    featureList: features.map((f) => f.title),
    audience: { "@type": "BusinessAudience", audienceType: "Companies and training centres", geographicArea: { "@type": "Country", name: "Cameroon" } },
    offers: { "@type": "Offer", price: 0, priceCurrency: "XAF" },
    publisher: { "@id": ORG_ID },
  };
}

export function aboutPageLd() {
  return { "@context": "https://schema.org", "@type": "AboutPage", url: `${SITE_URL}/about`, name: "About Zigex", mainEntity: { "@id": ORG_ID } };
}

const place = (item: BoardItem) => ({
  "@type": "Place",
  name: item.location || "Cameroon",
  address: {
    "@type": "PostalAddress",
    ...(item.location && { streetAddress: item.location }),
    // The town itself: "Mile 6 Nkwen" alone isn't a place search engines know.
    addressLocality: townOf(item.location)?.name ?? (item.location?.split(",").map((s) => s.trim()).filter(Boolean).pop() || "Bamenda"),
    ...(townOf(item.location) && { addressRegion: townOf(item.location)!.region }),
    addressCountry: "CM",
  },
});

/**
 * Internship → JobPosting (eligible for Google's job search), event → Event,
 * program → Course. Null when required facts are missing, so Google never
 * sees half-filled data.
 */
export function opportunityLd(item: BoardItem, description: string, path: string): Record<string, unknown> | null {
  const url = `${SITE_URL}${path}`;
  const organization = { "@type": "Organization", name: item.companyName || SITE_NAME, ...(item.companyLogo && { logo: item.companyLogo }) };
  const text = plainText(description, 5000) || item.title;

  if (item.kind === "internships") {
    if (!item.postedAt) return null;
    return {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: item.title,
      description: text,
      datePosted: item.postedAt,
      ...(item.closesAt && { validThrough: item.closesAt }),
      employmentType: "INTERN",
      hiringOrganization: organization,
      ...(item.workMode === "remote"
        ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "Cameroon" } }
        : { jobLocation: place(item) }),
      directApply: true,
      url,
      ...(item.image && { image: item.image }),
    };
  }

  if (item.kind === "events") {
    if (!item.startsAt) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: item.title,
      description: text,
      startDate: item.startsAt,
      ...(item.endsAt && { endDate: item.endsAt }),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode:
        item.workMode === "remote"
          ? "https://schema.org/OnlineEventAttendanceMode"
          : item.workMode === "hybrid"
            ? "https://schema.org/MixedEventAttendanceMode"
            : "https://schema.org/OfflineEventAttendanceMode",
      location: item.workMode === "remote" ? { "@type": "VirtualLocation", url } : place(item),
      organizer: organization,
      url,
      ...(item.image && { image: [item.image] }),
      offers: {
        "@type": "Offer",
        url,
        price: item.priceXaf ?? 0,
        priceCurrency: "XAF",
        availability: "https://schema.org/InStock",
      },
    };
  }

  // Programs
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: item.title,
    description: text,
    provider: organization,
    url,
    ...(item.image && { image: item.image }),
    ...(item.startsAt && {
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: item.workMode === "remote" ? "online" : item.workMode === "hybrid" ? "blended" : "onsite",
        startDate: item.startsAt,
        ...(item.endsAt && { endDate: item.endsAt }),
        location: item.workMode === "remote" ? undefined : place(item),
      },
    }),
    offers: { "@type": "Offer", category: item.hasFee ? "Paid" : "Free", price: item.priceXaf ?? 0, priceCurrency: "XAF" },
  };
}

/** Renders JSON-LD safely (a "</script>" inside a description can't break out). */
export function jsonLdScript(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
