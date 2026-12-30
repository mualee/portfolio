import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { socials } from "@/constants/socials";

export function Footer() {
	const t = useTranslations("footer");
	return (
		<footer className="border-t py-6">
			<div className="container mx-auto flex flex-col items-center justify-between gap-4 px-5 md:flex-row md:px-8">
				<p className="text-sm text-muted-foreground">
					{t("rights", { year: String(new Date().getFullYear()) })}
				</p>
				<div className="flex items-center gap-4">
					{socials.map(({ label, href, Icon }) => (
						<Button key={label} variant="ghost" size="icon" asChild>
							<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
								<Icon className="size-4" />
							</a>
						</Button>
					))}
				</div>
			</div>
		</footer>
	);
}
