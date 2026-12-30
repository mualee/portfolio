import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { site } from "@/seo/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

/** Social sharing image, one per language. */
export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) return new Response(null, { status: 404 });

	const [t, archivo, lao, portrait] = await Promise.all([
		getTranslations({ locale }),
		asset("fonts/Archivo-ExpandedBlack.ttf"),
		asset("fonts/NotoSansLao-Bold-og.ttf"),
		asset("mualee_small.png"),
	]);
	const name = t.raw("hero.name") as string[];
	const size = locale === "lo" ? 260 : 170;
	const inks = [
		{ color: "#00f2f5", left: 0 },
		{ color: "#ff2038", left: 20 },
		{ color: "#ffffff", left: 10 },
	];

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					background: "#0d0d0d",
					color: "#fff",
					fontFamily: "Archivo, Lao",
				}}
			>
				<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 800 }}>
					<div style={{ display: "flex", position: "relative", height: 370 }}>
						{inks.map(({ color, left }) => (
							<div
								key={color}
								style={{ position: "absolute", left, top: 0, display: "flex", flexDirection: "column", color, fontSize: size, lineHeight: locale === "lo" ? 1.4 : 1.05, letterSpacing: locale === "lo" ? 0 : -5 }}
							>
								{name.map((part) => (
									<span key={part}>{part}</span>
								))}
							</div>
						))}
					</div>
					<div style={{ display: "flex", flexDirection: "column", fontSize: 26, lineHeight: 1.5 }}>
						<span>{t("meta.ogTagline")}</span>
						<span style={{ color: "#a3a3a3" }}>{`${t("meta.ogPlace")} · ${new URL(site.url).host}`}</span>
					</div>
				</div>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src={`data:image/png;base64,${portrait.toString("base64")}`}
					width={400}
					height={600}
					style={{ position: "absolute", right: 30, bottom: 0 }}
					alt=""
				/>
			</div>
		),
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: "Archivo", data: archivo, weight: 700 },
				{ name: "Lao", data: lao, weight: 700 },
			],
		},
	);
}
