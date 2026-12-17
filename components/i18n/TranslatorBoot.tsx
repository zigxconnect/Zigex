"use client";

import { useEffect } from "react";
import { currentLanguage, loadTranslator } from "@/lib/translate";

/** In the root layout: translates every page when the visitor chose French. Renders nothing. */
export function TranslatorBoot() {
  useEffect(() => {
    if (currentLanguage() === "fr") loadTranslator();
  }, []);
  return null;
}
