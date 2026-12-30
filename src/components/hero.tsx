"use client";

import { Component, lazy, Suspense, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { Facebook, Github, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stereo } from "@/components/Stereo";

// Lazy load Dialog - only needed when user clicks "Download CV"
const CVDialog = lazy(() => import("@/components/CVDialog"));
const StereoScene = lazy(() => import("@/components/StereoScene"));

const socials = [
	{ label: "GitHub", href: "https://github.com/mualee", Icon: Github },
	{ label: "Facebook", href: "https://www.facebook.com/mualee.vf/", Icon: Facebook },
	{ label: "WhatsApp", href: "https://wa.me/8562055188317", Icon: MessageCircleMore },
];

function useMedia(query: string) {
	const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
	useEffect(() => {
		const mq = window.matchMedia(query);
		const update = () => setMatches(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, [query]);
	return matches;
}

/** The scene is decoration: without WebGL the hero simply stays flat. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? null : this.props.children;
	}
}

export function Hero() {
	const [showCVDialog, setShowCVDialog] = useState(false);
	const [ready, setReady] = useState(false);
	const wide = useMedia("(min-width: 1024px)");
	const still = useMedia("(prefers-reduced-motion: reduce)");
	const { ref, inView } = useInView({ initialInView: true });

	// Let the text paint before fetching three.js.
	useEffect(() => {
		const id = window.setTimeout(() => setReady(true), 200);
		return () => window.clearTimeout(id);
	}, []);

	return (
		<section
			id="home"
			ref={ref}
			className="relative flex min-h-[calc(100svh-4rem)] overflow-hidden"
		>
			<div className="absolute inset-0" aria-hidden>
				{ready && (
					<SceneBoundary>
						<Suspense fallback={null}>
							<StereoScene wide={wide} active={inView} still={still} />
						</Suspense>
					</SceneBoundary>
				)}
			</div>

			<div className="container mx-auto pointer-events-none relative flex flex-col justify-end gap-8 px-5 pb-12 pt-10 md:px-8 lg:pb-16">
				<img
					src="/images/smalls/mualee_small.webp"
					alt="Mualee portrait"
					width={205}
					height={307}
					loading="eager"
					className="mx-auto h-[270px] w-[180px] object-cover lg:hidden"
				/>
				<h1 className="display -ml-[0.05em] text-[clamp(3.4rem,11.5vw,11rem)]">
					<Stereo>Mua</Stereo>
					<br />
					<Stereo>LEE</Stereo>
				</h1>
				<div className="max-w-[34rem] space-y-6">
					<div className="space-y-2">
						<p className="text-xl font-bold md:text-2xl">
							Frontend Developer & Software Tester
						</p>
						<p className="text-muted-foreground md:text-lg">
							I build accessible, responsive, and performant web applications
							with modern technologies.
						</p>
					</div>
					<div className="pointer-events-auto flex w-fit flex-wrap items-center gap-2">
						<Button size="lg" asChild>
							<a href="https://github.com/mualee" target="_blank" rel="noopener noreferrer">
								View my work
							</a>
						</Button>
						<Button size="lg" variant="outline" onClick={() => setShowCVDialog(true)}>
							Download CV
						</Button>
						<div className="flex">
							{socials.map(({ label, href, Icon }) => (
								<Button key={label} variant="ghost" size="icon" className="size-11" asChild>
									<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
										<Icon className="size-5" />
									</a>
								</Button>
							))}
						</div>
					</div>
				</div>
			</div>

			{showCVDialog && (
				<Suspense fallback={null}>
					<CVDialog open={showCVDialog} onOpenChange={setShowCVDialog} />
				</Suspense>
			)}
		</section>
	);
}
