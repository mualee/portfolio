import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, ogImageUrl } from "./metadata";
import { faqKeys, site } from "./site";

function JsonLd({ data }: { data: object }) {
	return (
		<script
			type="application/ld+json"
			// "<" is escaped so no value can close the script element.
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replace(/</g, "\\u003c"),
			}}
		/>
	);
}

/** One linked graph: person, employer, website, profile page and FAQ. */
export async function HomeJsonLd({ locale }: { locale: Locale }) {
	const t = await getTranslations({ locale });
	const url = absoluteUrl("/", locale);
	const personId = `${site.url}/#person`;
	const orgId = `${site.url}/#employer`;
	const websiteId = `${site.url}/#website`;

	return (
		<JsonLd
			data={{
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": "Person",
						"@id": personId,
						name: locale === "lo" ? site.nameLo : site.name,
						alternateName: site.alternateNames,
						url: site.url,
						image: ogImageUrl(locale),
						jobTitle: t("hero.role"),
						description: t("meta.home.description"),
						email: `mailto:${site.email}`,
						telephone: site.phone,
						sameAs: [site.social.github, site.social.facebook],
						knowsAbout: site.knowsAbout,
						knowsLanguage: ["en", "lo"],
						nationality: { "@type": "Country", name: "Laos" },
						worksFor: { "@id": orgId },
						address: {
							"@type": "PostalAddress",
							addressLocality: "Luang Prabang",
							addressCountry: "LA",
						},
					},
					{ "@type": "Organization", "@id": orgId, ...site.employer },
					{
						"@type": "WebSite",
						"@id": websiteId,
						url: site.url,
						name: t("meta.siteName"),
						inLanguage: ["en", "lo"],
						publisher: { "@id": personId },
					},
					{
						"@type": "ProfilePage",
						"@id": `${url}#page`,
						url,
						name: t("meta.home.title"),
						inLanguage: locale,
						isPartOf: { "@id": websiteId },
						mainEntity: { "@id": personId },
						dateCreated: site.created,
						dateModified: site.updated,
					},
					{
						"@type": "FAQPage",
						"@id": `${url}#faq`,
						inLanguage: locale,
						mainEntity: faqKeys.map((key) => ({
							"@type": "Question",
							name: t(`faq.items.${key}.q`),
							acceptedAnswer: { "@type": "Answer", text: t(`faq.items.${key}.a`) },
						})),
					},
				],
			}}
		/>
	);
}

export async function BreadcrumbJsonLd({
	locale,
	name,
	path,
}: {
	locale: Locale;
	name: string;
	path: string;
}) {
	const t = await getTranslations({ locale, namespace: "nav" });
	return (
		<JsonLd
			data={{
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: t("home"), item: absoluteUrl("/", locale) },
					{ "@type": "ListItem", position: 2, name, item: absoluteUrl(path, locale) },
				],
			}}
		/>
	);
}
