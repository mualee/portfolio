"use client";

import { cn } from "@/lib/utils";
import { ModeToggle } from "./mode-toggle";
import { StereoToggle } from "./StereoToggle";
import { buttonVariants, Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';

// Inline the navigation menu trigger style to avoid importing @radix-ui/react-navigation-menu
const navTriggerStyle = "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50";

// Lazy load Sheet - only needed on mobile menu open
const MobileMenu = lazy(() => import("@/components/MobileMenu"));

const Navbar = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const scrollToSection = (sectionId: string) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};
	const OnIndex=window.location.pathname === '/';

	const navigationItems = [
		{ href: "#home", label: "Home" },
		{ href: "#about", label: "About" },
		// { href: "#projects", label: "Projects" },
		{ href: "#skills", label: "Skills" },
		{ href: "#contact", label: "Contact" },
	];

	const linkItems = [
		{ to: "/photo", label: "Photos" },
	];



	return (
		<section className="sticky top-0 z-50 flex h-16 items-center border-b bg-background">
			<div className="container mx-auto px-5 md:px-8">
				<nav className="justify-between hidden lg:flex">
					<div className="flex items-center gap-2">
						<img src="/logo.png" className="w-12 h-12 dark:invert" alt="logo" />
						<span className="text-2xl font-bold">Mualee</span>
					</div>
					<div className="flex items-center gap-6">
						<div className="flex items-center">
							
							{/* {!OnIndex && (
								<Link
									key="/"
									to="/"
									className={cn(
										"text-muted-foreground cursor-pointer",
										navTriggerStyle,
										buttonVariants({
											variant: "ghost",
										}),
									)}
								>
									Home
								</Link>
							)}
							 */}
							{OnIndex ? (
								navigationItems.map((item) => (
									<a
										key={item.href}
										href={item.href}
										onClick={(e) => {
											e.preventDefault();
											scrollToSection(item.href.substring(1));
										}}
										className={cn(
											"text-muted-foreground",
											navTriggerStyle,
											buttonVariants({
												variant: "ghost",
											}),
										)}
									>
										{item.label}
									</a>
								))
							) : (
								navigationItems.map((item) => (
									<Link
										key={item.href}
										to="/"
										hash={item.href.substring(1)}
										className={cn(
											"text-muted-foreground cursor-pointer",
											navTriggerStyle,
											buttonVariants({
												variant: "ghost",
											}),
										)}
									>
										{item.label}
									</Link>
								))
							)}
							
							{linkItems.map((item) => (
								<Link
									key={item.to}
									to={item.to}
									className={cn(
										"text-muted-foreground cursor-pointer",
										navTriggerStyle,
										buttonVariants({
											variant: "ghost",
										}),
									)}
								>
									{item.label}
								</Link>
							))}
						</div>
						<div className="flex gap-2 ">
							<StereoToggle />
							<ModeToggle />
						</div>
					</div>
				</nav>
				<div className="block lg:hidden">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<img
								src="/logo.png"
								className="w-12 h-12 dark:invert"
								alt="logo"
							/>
							<span className="text-xl font-bold">Mualee</span>
						</div>
						<div className="flex items-center gap-2">
						<StereoToggle />
						<Button
							variant={"outline"}
							name="mobile_menu"
							aria-label="Open mobile menu"
							size={"icon"}
							onClick={() => setMobileMenuOpen(true)}
						>
							<Menu className="size-4" />
						</Button>
						</div>
						{mobileMenuOpen && (
							<Suspense fallback={null}>
								<MobileMenu
									open={mobileMenuOpen}
									onOpenChange={setMobileMenuOpen}
									navigationItems={navigationItems}
									linkItems={linkItems}
									onScrollToSection={scrollToSection}
									isIndex={OnIndex}
								/>
							</Suspense>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Navbar;
