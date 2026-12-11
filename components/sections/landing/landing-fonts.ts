import { Anton } from "next/font/google";

/**
 * The display face (DESIGN.md), for the landing page and the /feed header.
 * Loaded by those pages, not the root layout, so other pages skip it.
 */
export const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});
