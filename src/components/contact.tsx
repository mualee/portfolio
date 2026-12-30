import { useTranslations } from "next-intl";
import { Stereo } from "@/components/Stereo";
import { site } from "@/seo/site";

export function Contact() {
	const t = useTranslations("contact");
	return (
		<section id="contact" className="flip w-full py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="text-2xl font-bold md:text-3xl">{t("title")}</h2>
				<p className="mt-2 max-w-[40rem] opacity-75 md:text-lg">
					{t("intro")}
				</p>

				<a
					href={`mailto:${site.email}`}
					className="display mt-12 block w-fit text-[clamp(1rem,5.7vw,5.6rem)] md:mt-16"
				>
					<Stereo>{site.email}</Stereo>
				</a>

				<dl className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[auto_1fr] md:gap-20 md:text-lg">
					<div>
						<dt className="opacity-75">{t("phone")}</dt>
						<dd className="font-bold">
							<a href={`tel:${site.phone}`} className="underline-offset-4 hover:underline">
								{site.phoneLabel}
							</a>
						</dd>
					</div>
					<div>
						<dt className="opacity-75">{t("location")}</dt>
						<dd className="font-bold">
							{t("address")}
						</dd>
					</div>
				</dl>
			</div>
		</section>
	);
}
