import { getTranslations } from "next-intl/server";
import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { privateMetadata } from "@/seo/metadata";

export async function generateMetadata({ params }: LocaleParams) {
	return privateMetadata(await resolveLocale(params), "dashboard");
}

export default async function DashboardPage({ params }: LocaleParams) {
	await resolveLocale(params);
	const t = await getTranslations("admin");
	return <h1 className="text-2xl font-bold">{t("dashboard")}</h1>;
}
