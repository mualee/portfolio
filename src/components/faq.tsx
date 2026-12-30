import { useTranslations } from "next-intl";
import { Stereo } from "@/components/Stereo";
import { faqKeys } from "@/seo/site";

/** Same content as the FAQPage structured data, which must be visible on the page. */
export function Faq() {
	const t = useTranslations("faq");
	return (
		<section id="faq" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto grid gap-10 px-5 md:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>{t("title")}</Stereo>
				</h2>
				<dl className="space-y-10">
					{faqKeys.map((key) => (
						<div key={key}>
							<dt className="text-xl font-bold md:text-2xl">{t(`items.${key}.q`)}</dt>
							<dd className="mt-2 max-w-[65ch] text-muted-foreground md:text-lg">
								{t(`items.${key}.a`)}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
