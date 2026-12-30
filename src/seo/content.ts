import type { useTranslations } from "next-intl";
import { skillGroups } from "@/constants/skills";
import { site } from "./site";

type Translate = ReturnType<typeof useTranslations<never>>;
type GroupKey = (typeof skillGroups)[number]["key"];

/** Skill names in the current language, for one group or all of them. */
export function getSkillNames(t: Translate, group?: GroupKey) {
	return skillGroups
		.filter(({ key }) => !group || key === group)
		.flatMap(({ skills }) => skills.map((s) => ("label" in s ? t(`skills.${s.label}`) : s.name)));
}

const faqKeys = ["who", "where", "ssmi", "tech", "contact"] as const;

/**
 * Questions and answers with live facts filled in, so changing a skill or a
 * contact detail updates the page, the structured data and llms.txt together.
 */
export function getFaq(t: Translate) {
	const facts = {
		employer: site.employer.name,
		employerLegal: site.employer.legalName,
		frontend: getSkillNames(t, "frontend").join(", "),
		backend: getSkillNames(t, "backend").join(", "),
		other: getSkillNames(t, "other").join(", "),
		email: site.email,
		phone: site.phone,
		github: site.social.github.replace("https://", ""),
	};
	return faqKeys.map((key) => ({
		key,
		question: t(`faq.items.${key}.q`),
		answer: t(`faq.items.${key}.a`, facts),
	}));
}
