"use client";

import { Glasses } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useStereo } from "@/store/stereo";

export function StereoToggle() {
	const t = useTranslations("stereo");
	const { on, toggle, restore } = useStereo();
	useEffect(restore, [restore]);
	return (
		<Button
			variant="outline"
			onClick={toggle}
			aria-pressed={on}
			aria-label={t("label")}
			title={t("label")}
			className="gap-2 px-3"
		>
			<Glasses className="size-5" aria-hidden />
			<span className="max-[359px]:hidden">{on ? t("on") : t("off")}</span>
		</Button>
	);
}
