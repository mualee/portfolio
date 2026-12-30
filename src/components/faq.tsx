import { useTranslations } from "next-intl";
import { Stereo } from "@/components/Stereo";
import { getFaq } from "@/seo/content";

/** Same content as the FAQPage structured data, which must be visible on the page. */
export function Faq() {
	const t = useTranslations();
	return (
		<section id="faq" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto grid gap-10 px-5 md:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>{t("faq.title")}</Stereo>
				</h2>
				<dl className="space-y-10">
					{getFaq(t).map(({ key, question, answer }) => (
						<div key={key}>
							<dt className="text-xl font-bold md:text-2xl">{question}</dt>
							<dd className="mt-2 max-w-[65ch] text-muted-foreground md:text-lg">
								{answer}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
