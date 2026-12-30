import { execSync } from "node:child_process";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/** Date of the last commit, so "last updated" never needs editing by hand. */
function lastUpdated() {
	try {
		const date = execSync("git log -1 --format=%cs", {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		}).trim();
		if (date) return date;
	} catch {
		// No git where this is being built: fall through to the build date.
	}
	return new Date().toISOString().slice(0, 10);
}

const nextConfig: NextConfig = {
	env: { SITE_UPDATED: lastUpdated() },
	transpilePackages: ["three"],
	images: { formats: ["image/avif", "image/webp"] },
};

export default createNextIntlPlugin()(nextConfig);
