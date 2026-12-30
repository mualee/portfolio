import { useTranslations } from "next-intl";
import Navbar from "@/components/Navbar";
import { Stereo } from "@/components/Stereo";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
	const t = useTranslations("notFound");
	return (
		<>
			<Navbar />
			<main className="container mx-auto px-5 py-20 md:px-8">
				<p className="display text-[clamp(7rem,26vw,20rem)]" aria-hidden>
					<Stereo>404</Stereo>
				</p>
				<h1 className="mt-8 text-3xl font-bold">{t("title")}</h1>
				<p className="mb-8 mt-2 text-muted-foreground">{t("text")}</p>
				<Button size="lg" asChild>
					<Link href="/">{t("home")}</Link>
				</Button>
			</main>
		</>
	);
}
