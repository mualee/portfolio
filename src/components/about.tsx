import { Stereo } from "@/components/Stereo";

const timeline = [
	{
		title: "Senior Frontend Developer",
		place: "Tech Solutions Inc.",
		years: "2021 - Present",
		text: "Leading frontend development for enterprise applications.",
	},
	{
		title: "Full-Stack Developer",
		place: "Digital Innovations",
		years: "2018 - 2021",
		text: "Developed and maintained multiple web applications.",
	},
	{
		title: "BSc in Computer Science",
		place: "University of Technology",
		years: "2014 - 2018",
		text: "Graduated with honors, specialized in web technologies.",
	},
];

export function About() {
	return (
		<section id="about" className="w-full border-t py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="display text-5xl md:text-7xl">
					<Stereo>About me</Stereo>
				</h2>

				<div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-16">
					<p className="text-pretty text-2xl font-medium leading-snug md:text-4xl md:leading-tight">
						I'm a passionate full-stack developer with over 3 years of
						experience building web applications. I specialize in JavaScript,
						React, Node.js, and modern web technologies.
					</p>
					<div className="space-y-4 text-muted-foreground md:text-lg">
						<p>
							My journey in web development started when I was in college, where
							I built my first website. Since then, I've worked with startups
							and established companies to create intuitive and performant
							digital experiences.
						</p>
						<p>
							When I'm not coding, you can find me hiking, reading, or
							experimenting with new technologies. I'm always looking to learn
							and grow as a developer.
						</p>
					</div>
				</div>

				<h3 className="mt-20 text-2xl font-bold">Education & experience</h3>
				<ol className="mt-6 border-b">
					{timeline.map((item) => (
						<li
							key={item.title}
							className="grid gap-x-8 gap-y-1 border-t py-6 md:grid-cols-[10rem_1fr_1fr]"
						>
							<p className="tabular-nums text-muted-foreground">{item.years}</p>
							<div>
								<h4 className="text-xl font-bold">{item.title}</h4>
								<p className="text-muted-foreground">{item.place}</p>
							</div>
							<p className="mt-1 text-muted-foreground md:mt-0">{item.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
