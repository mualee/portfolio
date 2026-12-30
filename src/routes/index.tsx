
import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Critical above-fold components loaded immediately
import Navbar from "@/components/Navbar";
import { Hero } from "@/components/hero";

// Below-fold components lazy loaded
const About = lazy(() => import("@/components/about").then(m => ({ default: m.About })));
const Skills = lazy(() => import("@/components/skills").then(m => ({ default: m.Skills })));
const Contact = lazy(() => import("@/components/contact").then(m => ({ default: m.Contact })));
const Footer = lazy(() => import("@/components/footer").then(m => ({ default: m.Footer })));

export const Route = createFileRoute("/")({
	component: IndexPage,
});

function IndexPage() {
	return (
		<div className="relative">
			<Navbar />
			<main>
				<Hero />
				<Suspense fallback={null}>
					<About />
					{/* <Projects /> */}
					<Skills />
					<Contact />
				</Suspense>
			</main>
			<Suspense fallback={null}>
				<Footer />
			</Suspense>
	</div>);
}