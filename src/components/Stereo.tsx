"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

/** Text printed in two inks, one per eye. The inks converge when it scrolls into view. */
export function Stereo({
	children,
	className,
}: {
	children: string;
	className?: string;
}) {
	const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
	return (
		<span
			ref={ref}
			data-text={children}
			data-settled={inView}
			className={cn("stereo", className)}
		>
			{children}
		</span>
	);
}
