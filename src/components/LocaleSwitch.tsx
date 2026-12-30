"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";

/** Links to the same page in the other language. */
export function LocaleSwitch() {
	const t = useTranslations("nav");
	const other = useLocale() === "lo" ? "en" : "lo";
	return (
		<Button variant="outline" className="px-3" asChild>
			<Link
				href={usePathname()}
				locale={other}
				lang={other}
				hrefLang={other}
				aria-label={t("switchLocaleLabel")}
			>
				{t("switchLocale")}
			</Link>
		</Button>
	);
}
