import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  // hreflang alternates are emitted in the HTML metadata and the sitemap.
  alternateLinks: false,
});
