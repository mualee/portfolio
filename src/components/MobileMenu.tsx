"use client";

import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link } from "@/i18n/navigation";
import { ModeToggle } from "./mode-toggle";

interface MobileMenuProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	items: { href: string; label: string }[];
}

export default function MobileMenu({ open, onOpenChange, items }: MobileMenuProps) {
	const t = useTranslations("nav");
	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className="overflow-y-auto" aria-describedby={undefined}>
				<SheetHeader>
					<SheetTitle className="text-left">{t("menuTitle")}</SheetTitle>
				</SheetHeader>
				<nav className="my-6 flex flex-col" aria-label={t("main")}>
					{items.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							onClick={() => onOpenChange(false)}
							className="py-3 text-lg font-semibold"
						>
							{item.label}
						</Link>
					))}
				</nav>
				<div className="border-t pt-6">
					<ModeToggle />
				</div>
			</SheetContent>
		</Sheet>
	);
}
