import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, Noto_Sans_Lao } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { routing } from "@/i18n/routing";
import { site } from "@/seo/site";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const lao = Noto_Sans_Lao({ subsets: ["lao"], axes: ["wdth"], variable: "--font-lao" });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
	],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) return {};
	const t = await getTranslations({ locale, namespace: "meta" });
	return {
		metadataBase: new URL(site.url),
		title: { default: t("home.title"), template: `%s | ${site.name} (${site.nameLo})` },
		description: t("home.description"),
		applicationName: t("siteName"),
		authors: [{ name: site.name, url: site.url }],
		creator: site.name,
		keywords: site.keywords,
		robots: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
		other: {
			"geo.region": site.geo.region,
			"geo.placename": site.geo.placename,
			"geo.position": `${site.geo.latitude};${site.geo.longitude}`,
			ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
		},
	};
}

// Runs before first paint so a saved theme or 3D setting never flashes.
const bootScript = `(function(){var d=document.documentElement,t,s;try{t=localStorage.getItem("vite-ui-theme");s=localStorage.getItem("stereo")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
d.classList.add(t);d.dataset.stereo=s==="on"?"on":"off"})()`;

const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`;

export default async function LocaleLayout({ children, params }: Props) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	return (
		<html
			lang={locale}
			className={`${archivo.variable} ${lao.variable}`}
			data-stereo="off"
			data-scroll-behavior="smooth"
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: bootScript }} />
			</head>
			<body>
				<noscript>
					<iframe
						src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
						height="0"
						width="0"
						style={{ display: "none", visibility: "hidden" }}
					/>
				</noscript>
				<NextIntlClientProvider>
					<ThemeProvider>
						{children}
						<Toaster />
					</ThemeProvider>
				</NextIntlClientProvider>
				<Script id="gtm" strategy="afterInteractive">
					{gtmScript}
				</Script>
			</body>
		</html>
	);
}
