"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { LocaleSwitch } from "./LocaleSwitch";
import { ModeToggle } from "./mode-toggle";
import { StereoToggle } from "./StereoToggle";

// Only needed once the mobile menu is opened
const MobileMenu = dynamic(() => import("@/components/MobileMenu"), { ssr: false });

const links = [
	{ href: "/#home", key: "home" },
	{ href: "/#about", key: "about" },
	{ href: "/#skills", key: "skills" },
	{ href: "/#faq", key: "faq" },
	{ href: "/#contact", key: "contact" },
	{ href: "/photo", key: "photos" },
] as const;

export default function Navbar() {
	const t = useTranslations("nav");
	const [menuOpen, setMenuOpen] = useState(false);
	const items = links.map(({ href, key }) => ({ href, label: t(key) }));

	return (
		<header className="sticky top-0 z-50 flex h-16 items-center border-b bg-background">
			<div className="container mx-auto flex items-center justify-between px-5 md:px-8">
				<Link href="/" className="flex items-center gap-2">
					<Image src="/logo.png" width={48} height={48} className="dark:invert" alt="" />
					<span className="text-xl font-bold max-[359px]:hidden lg:text-2xl">Mualee</span>
				</Link>
				<div className="flex items-center gap-2">
					<nav className="mr-4 hidden lg:flex" aria-label={t("main")}>
						{items.map((item) => (
							<Button key={item.href} variant="ghost" className="text-muted-foreground" asChild>
								<Link href={item.href}>{item.label}</Link>
							</Button>
						))}
					</nav>
					<StereoToggle />
					<LocaleSwitch />
					<div className="hidden lg:block">
						<ModeToggle />
					</div>
					<Button
						variant="outline"
						name="mobile_menu"
						aria-label={t("menu")}
						size="icon"
						className="lg:hidden"
						onClick={() => setMenuOpen(true)}
					>
						<Menu className="size-4" />
					</Button>
				</div>
			</div>
			{menuOpen && <MobileMenu open onOpenChange={setMenuOpen} items={items} />}
		</header>
	);
}
