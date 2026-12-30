"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Component, type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Stereo } from "@/components/Stereo";
import { socials } from "@/constants/socials";
import { site } from "@/seo/site";

// Lazy load Dialog - only needed when user clicks "Download CV"
const CVDialog = dynamic(() => import("@/components/CVDialog"), { ssr: false });
const StereoScene = dynamic(() => import("@/components/StereoScene"), { ssr: false });

function useMedia(query: string) {
	return useSyncExternalStore(
		(onChange) => {
			const mq = window.matchMedia(query);
			mq.addEventListener("change", onChange);
			return () => mq.removeEventListener("change", onChange);
		},
		() => window.matchMedia(query).matches,
		() => false,
	);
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
	const t = useTranslations("hero");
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
						<StereoScene wide={wide} active={inView} still={still} />
					</SceneBoundary>
				)}
			</div>
			{/* Fades the particles out behind the copy so it stays readable. */}
			<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/75 via-45% to-transparent to-65% lg:bg-gradient-to-r lg:via-background/70 lg:via-35% lg:to-60%" />

			<div className="container mx-auto pointer-events-none relative flex flex-col justify-end gap-8 px-5 pb-12 pt-10 md:px-8 lg:pb-16">
				<Image
					src="/images/smalls/mualee_small.webp"
					alt={t("portraitAlt")}
					width={205}
					height={307}
					priority
					className="mx-auto h-[270px] w-[180px] object-cover lg:hidden"
				/>
				<h1 className="display -ml-[0.05em] text-[clamp(3.4rem,11.5vw,11rem)]">
					{(t.raw("name") as string[]).map((part) => (
						<span key={part} className="block">
							<Stereo>{part}</Stereo>{" "}
						</span>
					))}
				</h1>
				<div className="max-w-[34rem] space-y-6">
					<div className="space-y-2">
						<p className="text-xl font-bold md:text-2xl">
							{t("role")}
						</p>
						<p className="text-muted-foreground md:text-lg">
							{t("intro")}
						</p>
					</div>
					<div className="pointer-events-auto flex w-fit flex-wrap items-center gap-2">
						<Button size="lg" asChild>
							<a href={site.social.github} target="_blank" rel="noopener noreferrer">
								{t("work")}
							</a>
						</Button>
						<Button size="lg" variant="outline" onClick={() => setShowCVDialog(true)}>
							{t("cv")}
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
				<CVDialog open={showCVDialog} onOpenChange={setShowCVDialog} />
			)}
		</section>
	);
}
