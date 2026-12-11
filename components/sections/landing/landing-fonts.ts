import { Anton } from "next/font/google";

/**
 * The landing page's display face (DESIGN.md). Loaded here, not in the root
 * layout, so only the landing page downloads it.
 */
export const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});
