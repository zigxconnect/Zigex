import { SearchLanding, searchLandingMetadata } from "@/components/seo/SearchLanding";

// Rendered per visit (the lists behind it are cached), so a build without the backend never saves an empty page.
export const dynamic = "force-dynamic";
export const metadata = searchLandingMetadata("/training-programs-in-cameroon");

export default function Page() {
  return <SearchLanding path="/training-programs-in-cameroon" />;
}
