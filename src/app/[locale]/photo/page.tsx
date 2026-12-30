import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/footer";
import { Stereo } from "@/components/Stereo";
import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { BreadcrumbJsonLd } from "@/seo/JsonLd";
import { pageMetadata } from "@/seo/metadata";
import { Gallery } from "./Gallery";

export async function generateMetadata({ params }: LocaleParams) {
	return pageMetadata(await resolveLocale(params), "photo", "/photo");
}

export default async function PhotoPage({ params }: LocaleParams) {
	const locale = await resolveLocale(params);
	const t = await getTranslations("photo");
	return (
		<>
			<BreadcrumbJsonLd locale={locale} name={t("title")} path="/photo" />
			<Navbar />
			<main className="container mx-auto px-5 py-16 md:px-8">
				<h1 className="display mb-12 text-5xl md:text-7xl">
					<Stereo>{t("title")}</Stereo>
				</h1>
				<Gallery />
			</main>
			<Footer />
		</>
	);
}
