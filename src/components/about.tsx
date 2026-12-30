import { useTranslations } from "next-intl";
import { Stereo } from "@/components/Stereo";

const timeline = ["senior", "fullstack", "degree"] as const;

export function About() {
	const t = useTranslations("about");
	return (
		<section id="about" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>{t("title")}</Stereo>
				</h2>

				<div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-16">
					<p className="text-pretty text-2xl font-medium leading-snug md:text-4xl md:leading-tight">
						{t("lead")}
					</p>
					<div className="space-y-4 text-muted-foreground md:text-lg">
						<p>
							{t("story")}
						</p>
						<p>
							{t("free")}
						</p>
					</div>
				</div>

				<h3 className="mt-20 text-2xl font-bold">{t("timelineTitle")}</h3>
				<ol className="mt-6 border-b">
					{timeline.map((item) => (
						<li
							key={item}
							className="grid gap-x-8 gap-y-1 border-t py-6 md:grid-cols-[10rem_1fr_1fr]"
						>
							<p className="tabular-nums text-muted-foreground">{t(`timeline.${item}.years`)}</p>
							<div>
								<h4 className="text-xl font-bold">{t(`timeline.${item}.title`)}</h4>
								<p className="text-muted-foreground">{t(`timeline.${item}.place`)}</p>
							</div>
							<p className="mt-1 text-muted-foreground md:mt-0">{t(`timeline.${item}.text`)}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
