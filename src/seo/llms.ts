import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { getFaq, getSkillNames } from "./content";
import { absoluteUrl } from "./metadata";
import { pages, site } from "./site";

const timeline = ["senior", "fullstack", "degree"] as const;

const contact = [
	`- Email: ${site.email}`,
	`- Phone: ${site.phone}`,
	`- WhatsApp: ${site.social.whatsapp}`,
	`- GitHub: ${site.social.github}`,
	`- Facebook: ${site.social.facebook}`,
];

async function pageLinks(locale: Locale) {
	const t = await getTranslations({ locale, namespace: "meta" });
	return pages.map(
		({ path, key }) =>
			`- [${t(`${key}.title`)}](${absoluteUrl(path, locale)}): ${t(`${key}.description`)}`,
	);
}

/** Short index in the llmstxt.org format. */
export async function llmsIndex() {
	const t = await getTranslations({ locale: routing.defaultLocale });
	return [
		`# ${site.name} (${site.nameLo})`,
		"",
		`> ${t("meta.home.description")}`,
		"",
		`Also written: ${site.alternateNames.join(", ")}`,
		`Last updated: ${site.updated}`,
		"",
		"## Pages",
		"",
		...(await Promise.all(routing.locales.map(pageLinks))).flat(),
		`- [Full text](${site.url}/llms-full.txt): everything on this site, in every language`,
		"",
		"## Contact",
		"",
		...contact,
		"",
	].join("\n");
}

async function fullText(locale: Locale) {
	const t = await getTranslations({ locale });
	return [
		`# ${t("meta.home.title")}`,
		"",
		`URL: ${absoluteUrl("/", locale)}`,
		`Language: ${locale}`,
		"",
		`> ${t("meta.home.description")}`,
		"",
		`## ${t("about.title")}`,
		"",
		t("about.lead"),
		"",
		t("about.story"),
		"",
		t("about.free"),
		"",
		`## ${t("about.timelineTitle")}`,
		"",
		...timeline.map((key) => {
			const item = (field: "title" | "place" | "years" | "text") =>
				t(`about.timeline.${key}.${field}`);
			return `- ${item("title")}, ${item("place")} (${item("years")}): ${item("text")}`;
		}),
		"",
		`## ${t("skills.title")}`,
		"",
		getSkillNames(t).join(", "),
		"",
		`## ${t("faq.title")}`,
		...getFaq(t).flatMap(({ question, answer }) => ["", `### ${question}`, "", answer]),
		"",
		`## ${t("contact.title")}`,
		"",
		...contact,
		`- ${t("contact.location")}: ${t("contact.address")}`,
	].join("\n");
}

/** The whole site as Markdown, one part per language. */
export async function llmsFull() {
	const parts = await Promise.all(routing.locales.map(fullText));
	return `Last updated: ${site.updated}\n\n${parts.join("\n\n---\n\n")}\n`;
}

export const textResponse = (body: string) =>
	new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
