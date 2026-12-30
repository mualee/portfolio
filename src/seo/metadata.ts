import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "./site";

const ogLocale: Record<Locale, string> = { en: "en_US", lo: "lo_LA" };

export function absoluteUrl(path: string, locale: Locale) {
	const pathname = getPathname({ href: path, locale });
	return pathname === "/" ? site.url : site.url + pathname;
}

/** hreflang map for one page, x-default pointing at the default language. */
export function languageAlternates(path: string): Record<string, string> {
	return {
		...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(path, l)])),
		"x-default": absoluteUrl(path, routing.defaultLocale),
	};
}

export const ogImageUrl = (locale: Locale) => `${site.url}/api/og/${locale}`;

/** Full metadata for an indexable page, in the given language. */
export async function pageMetadata(
	locale: Locale,
	key: "home" | "photo",
	path: string,
): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "meta" });
	const title = t(`${key}.title`);
	const description = t(`${key}.description`);
	const url = absoluteUrl(path, locale);
	const image = {
		url: ogImageUrl(locale),
		width: 1200,
		height: 630,
		type: "image/png",
		alt: `${site.name} (${site.nameLo}) - ${t("ogTagline")}`,
	};

	return {
		title: key === "home" ? { absolute: title } : title,
		description,
		alternates: {
			canonical: url,
			languages: languageAlternates(path),
			// Plain-text version of the whole site for AI assistants.
			types: { "text/plain": `${site.url}/llms-full.txt` },
		},
		openGraph: {
			type: key === "home" ? "profile" : "website",
			url,
			title,
			description,
			siteName: t("siteName"),
			locale: ogLocale[locale],
			alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
			images: [image],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [image],
		},
	};
}

/** Metadata for pages that must stay out of search results. */
export async function privateMetadata(
	locale: Locale,
	key: "login" | "dashboard" | "posts",
): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "meta" });
	return { title: t(`${key}.title`), robots: { index: false, follow: false } };
}
