import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
	transpilePackages: ["three"],
	images: { formats: ["image/avif", "image/webp"] },
};

export default createNextIntlPlugin()(nextConfig);
