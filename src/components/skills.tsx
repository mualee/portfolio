import type { CSSProperties } from "react";
import { Stereo } from "@/components/Stereo";

const groups = [
	{
		title: "Frontend",
		skills: [
			{ name: "HTML/CSS", level: 95 },
			{ name: "JavaScript", level: 90 },
			{ name: "React", level: 85 },
			{ name: "Next.js", level: 80 },
			{ name: "Tailwind CSS", level: 90 },
		],
	},
	{
		title: "Backend",
		skills: [
			{ name: "Node.js", level: 85 },
			{ name: "Express", level: 80 },
			{ name: "MongoDB", level: 75 },
			{ name: "PostgreSQL", level: 70 },
			{ name: "GraphQL", level: 65 },
		],
	},
	{
		title: "Other",
		skills: [
			{ name: "Git/GitHub", level: 90 },
			{ name: "Docker", level: 70 },
			{ name: "AWS", level: 65 },
			{ name: "UI/UX Design", level: 75 },
			{ name: "Testing", level: 70 },
		],
	},
];

export function Skills() {
	return (
		<section id="skills" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>Skills</Stereo>
				</h2>
				<p className="mt-4 text-muted-foreground md:text-lg">
					Technologies and tools I work with
				</p>

				<div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-3">
					{groups.map((group) => (
						<div key={group.title}>
							<h3 className="text-2xl font-bold">{group.title}</h3>
							<ul className="mt-6 space-y-6">
								{group.skills.map((skill) => (
									<li key={skill.name}>
										<div className="mb-2 flex items-baseline justify-between gap-4">
											<span className="font-medium">{skill.name}</span>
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
