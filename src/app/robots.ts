import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { privatePaths, site } from "@/seo/site";

export default function robots(): MetadataRoute.Robots {
	return {
		// One rule for every crawler, AI ones included. A separate "Allow: /" group
		// per bot would cancel the disallow list for that bot.
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: privatePaths.flatMap((href) =>
				routing.locales.map((locale) => getPathname({ href, locale })),
			),
		},
		sitemap: `${site.url}/sitemap.xml`,
		host: site.url,
	};
}
