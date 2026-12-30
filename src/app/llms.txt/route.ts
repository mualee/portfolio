import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { skillGroups } from "@/constants/skills";
import { absoluteUrl } from "@/seo/metadata";
import { faqKeys, pages, site } from "@/seo/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants, generated from the site's own content. */
export async function GET() {
	const en = await getTranslations({ locale: "en" });
	const names = skillGroups.flatMap((g) =>
		g.skills.map((s) => ("label" in s ? en(`skills.${s.label}`) : s.name)),
	);
	const lines = [
		`# ${site.name} (${site.nameLo})`,
		"",
		`> ${en("meta.home.description")}`,
		"",
		`Also written: ${site.alternateNames.join(", ")}`,
		`Last updated: ${site.updated}`,
		"",
		"## Pages",
		"",
	];
	for (const locale of routing.locales) {
		const t = await getTranslations({ locale, namespace: "meta" });
		for (const { path, key } of pages) {
			lines.push(`- [${t(`${key}.title`)}](${absoluteUrl(path, locale)}): ${t(`${key}.description`)}`);
		}
	}
	lines.push("", "## About", "", en("about.lead"), "", "## Skills", "", names.join(", "));
	for (const locale of routing.locales) {
		const t = await getTranslations({ locale, namespace: "faq" });
		lines.push("", `## ${t("title")}`);
		for (const key of faqKeys) lines.push("", `### ${t(`items.${key}.q`)}`, "", t(`items.${key}.a`));
	}
	lines.push(
		"", "## Contact", "",
		`- Email: ${site.email}`,
		`- WhatsApp: ${site.social.whatsapp}`,
		`- GitHub: ${site.social.github}`,
		`- Facebook: ${site.social.facebook}`,
		"",
	);
	return new Response(lines.join("\n"), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
