import type { MetadataRoute } from "next";
import { photos } from "@/constants/photos";
import { routing } from "@/i18n/routing";
import { absoluteUrl, languageAlternates } from "@/seo/metadata";
import { pages, site } from "@/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return pages.flatMap(({ path, key, priority, changeFrequency }) =>
		routing.locales.map((locale) => ({
			url: absoluteUrl(path, locale),
			lastModified: site.updated,
			changeFrequency,
			priority,
			alternates: { languages: languageAlternates(path) },
			...(key === "photo" && { images: photos.map((p) => site.url + p.small) }),
		})),
	);
}
