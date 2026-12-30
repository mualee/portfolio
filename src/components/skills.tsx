import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { Stereo } from "@/components/Stereo";
import { skillGroups } from "@/constants/skills";

export function Skills() {
	const t = useTranslations("skills");
	return (
		<section id="skills" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>{t("title")}</Stereo>
				</h2>
				<p className="mt-4 text-muted-foreground md:text-lg">
					{t("intro")}
				</p>

				<div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-3">
					{skillGroups.map((group) => (
						<div key={group.key}>
							<h3 className="text-2xl font-bold">{t(group.key)}</h3>
							<ul className="mt-6 space-y-6">
								{group.skills.map((skill) => (
									<li key={"label" in skill ? skill.label : skill.name}>
										<div className="mb-2 flex items-baseline justify-between gap-4">
											<span className="font-medium">
												{"label" in skill ? t(skill.label) : skill.name}
											</span>
											<span className="tabular-nums text-muted-foreground">
												{skill.level}%
											</span>
										</div>
										<div className="bg-muted" aria-hidden>
											{/* Stronger skills float further off the page. */}
											<div
												className="stereo-bar"
												style={{
													width: `${skill.level}%`,
													"--d": `${(skill.level - 55) / 8}px`,
												} as CSSProperties}
											/>
										</div>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
