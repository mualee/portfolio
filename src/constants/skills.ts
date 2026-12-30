/** `label` marks a skill whose name is translated (see messages/*.json). */
export const skillGroups = [
	{
		key: "frontend",
		skills: [
			{ name: "HTML/CSS", level: 95 },
			{ name: "JavaScript", level: 90 },
			{ name: "React", level: 85 },
			{ name: "Next.js", level: 80 },
			{ name: "Tailwind CSS", level: 90 },
		],
	},
	{
		key: "backend",
		skills: [
			{ name: "Node.js", level: 85 },
			{ name: "Express", level: 80 },
			{ name: "MongoDB", level: 75 },
			{ name: "PostgreSQL", level: 70 },
			{ name: "GraphQL", level: 65 },
		],
	},
	{
		key: "other",
		skills: [
			{ name: "Git/GitHub", level: 90 },
			{ name: "Docker", level: 70 },
			{ name: "AWS", level: 65 },
			{ label: "uiux", level: 75 },
			{ label: "testing", level: 70 },
		],
	},
] as const;
