import Navbar from "@/components/Navbar";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { HomeJsonLd } from "@/seo/JsonLd";
import { pageMetadata } from "@/seo/metadata";

export async function generateMetadata({ params }: LocaleParams) {
	return pageMetadata(await resolveLocale(params), "home", "/");
}

export default async function HomePage({ params }: LocaleParams) {
	const locale = await resolveLocale(params);
	return (
		<>
			<HomeJsonLd locale={locale} />
			<Navbar />
			<main>
				<Hero />
				<About />
				<Skills />
				<Faq />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
