"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { photos } from "@/constants/photos";

const PER_PAGE = 9;
const pageCount = Math.ceil(photos.length / PER_PAGE);

export function Gallery() {
	const t = useTranslations("photo");
	const [page, setPage] = useState(0);
	const [selected, setSelected] = useState<(typeof photos)[number] | null>(null);
	const visible = photos.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
	const go = (step: number) => setPage((p) => (p + step + pageCount) % pageCount);

	return (
		<>
			<div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-3">
				{visible.map((photo, i) => (
					<button
						type="button"
						key={photo.number}
						aria-label={t("open", { number: photo.number })}
						onClick={() => setSelected(photo)}
						className="relative aspect-[4/5] overflow-hidden bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<Image
							src={photo.small}
							alt={t("alt", { number: photo.number })}
							fill
							priority={i < 2}
							sizes="(min-width: 1024px) 33vw, 50vw"
							className="object-cover"
						/>
					</button>
				))}
			</div>

			<nav className="mt-8 flex items-center justify-between" aria-label={t("title")}>
				<Button variant="outline" onClick={() => go(-1)}>
					← {t("previous")}
				</Button>
				<span className="text-sm text-muted-foreground">
					{t("page", { current: page + 1, total: pageCount })}
				</span>
				<Button variant="outline" onClick={() => go(1)}>
					{t("next")} →
				</Button>
			</nav>

			<Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
				{selected && (
					<DialogContent className="w-[90vw] lg:w-auto lg:max-w-lg" aria-describedby={undefined}>
						<DialogHeader>
							<DialogTitle>{t("dialogTitle", { number: selected.number })}</DialogTitle>
						</DialogHeader>
						{/* Resized by next/image; the originals are around 11 MB each. */}
						<Image
							src={selected.src}
							alt={t("alt", { number: selected.number })}
							width={4000}
							height={6000}
							sizes="(min-width: 1024px) 480px, 90vw"
							className="mx-auto max-h-[70vh] w-auto bg-muted object-contain"
						/>
						<DialogFooter className="gap-2">
							<Button variant="outline" onClick={() => setSelected(null)}>
								{t("close")}
							</Button>
							<Button asChild>
								<a href={selected.src} download={`Mua_Lee_${selected.number}.jpg`}>
									{t("download")}
								</a>
							</Button>
						</DialogFooter>
					</DialogContent>
				)}
			</Dialog>
		</>
	);
}
