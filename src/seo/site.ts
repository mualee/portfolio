/** Facts about the site that do not depend on the language. */
export const site = {
	url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mualee.com").replace(/\/$/, ""),
	/** Bump when the content changes; feeds the sitemap and structured data. */
	updated: "2026-12-30",
	created: "2024-01-01",
	gtmId: "GTM-PDQLSP2M",
	name: "Mua Lee",
	nameLo: "ມົວລີ",
	alternateNames: ["Mua Lee", "MuaLee", "Mualee", "mualee", "mualee VF", "ມົວລີ", "ມົວ ລີ"],
	email: "mualee072@gmail.com",
	phone: "+8562055188317",
	phoneLabel: "20 55188317",
	employer: {
		name: "SSMI Laos",
		legalName: "ສະຖາບັນການເງິນຈຸລະພາກທີ່ຮັບເງິນຝາກ ສິນຊັບເມືອງເໜືອ ຈຳກັດ",
		alternateName: ["ssmilaos", "SSMI", "ສິນຊັບເມືອງເໜືອ"],
		url: "https://ssmilaos.com",
	},
	geo: { region: "LA", placename: "Luang Prabang, Laos" },
	social: {
		github: "https://github.com/mualee",
		facebook: "https://www.facebook.com/mualee.vf/",
		whatsapp: "https://wa.me/8562055188317",
	},
	keywords: [
		"mualee", "Mua Lee", "mualee.com", "mualee VF", "ມົວລີ", "ມົວ ລີ", "SSMI Laos", "ssmilaos", "ສິນຊັບເມືອງເໜືອ",
		"frontend developer", "web developer", "react developer", "next.js developer",
		"developer laos", "lao developer", "ນັກພັດທະນາເວັບ", "ນັກພັດທະນາ",
	],
	knowsAbout: [
		"Web Development", "React", "Next.js", "TypeScript", "JavaScript", "Node.js",
		"Tailwind CSS", "Three.js", "UI/UX Design", "Software Testing",
	],
};

/** Public, indexable pages. The sitemap and llms.txt are built from this list. */
export const pages = [
	{ path: "/", key: "home", priority: 1, changeFrequency: "weekly" },
	{ path: "/photo", key: "photo", priority: 0.5, changeFrequency: "monthly" },
] as const;

/** Pages kept out of search results. */
export const privatePaths = ["/login", "/dashboard", "/posts"];

export const faqKeys = ["who", "ssmi", "tech", "contact"] as const;
