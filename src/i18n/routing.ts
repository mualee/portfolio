import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["en", "lo"],
	defaultLocale: "en",
	// English keeps the original URLs (/), Lao lives under /lo.
	localePrefix: "as-needed",
	// hreflang is emitted by the page metadata instead of a Link header.
	alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
