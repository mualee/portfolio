import type { MetadataRoute } from "next";
import en from "~messages/en.json";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: en.meta.siteName,
		short_name: "Mua Lee",
		description: en.meta.home.description,
		start_url: "/",
		display: "standalone",
		background_color: "#0d0d0d",
		theme_color: "#0d0d0d",
		icons: [
			{ src: "/icon.png", sizes: "512x512", type: "image/png" },
			{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
		],
	};
}
