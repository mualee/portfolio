/**
 * The live domain. mualee.com lapsed and is due to return: change this one line
 * then, and redirect jarnmua.com to it.
 */
const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jarnmua.com").replace(/\/$/, "");

/** Facts about the site that do not depend on the language. */
export const site = {
	url,
	/** Last commit date, set in next.config.ts. Feeds the sitemap, JSON-LD and llms.txt. */
	updated: process.env.SITE_UPDATED ?? new Date().toISOString().slice(0, 10),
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
	/** City centre of Luang Prabang, not a street address. */
	geo: { region: "LA-LP", placename: "Luang Prabang, Laos", latitude: 19.8856, longitude: 102.1347 },
	social: {
		github: "https://github.com/mualee",
		facebook: "https://www.facebook.com/mualee.vf/",
		whatsapp: "https://wa.me/8562055188317",
	},
	keywords: [
		"mualee", "Mua Lee", new URL(url).hostname, "mualee VF", "ມົວລີ", "ມົວ ລີ", "SSMI Laos", "ssmilaos", "ສິນຊັບເມືອງເໜືອ",
		"frontend developer", "web developer", "react developer", "next.js developer",
		"developer laos", "lao developer", "ນັກພັດທະນາເວັບ", "ນັກພັດທະນາ",
	],
};

/** Public, indexable pages. The sitemap and llms.txt are built from this list. */
export const pages = [
	{ path: "/", key: "home", priority: 1, changeFrequency: "weekly" },
	{ path: "/photo", key: "photo", priority: 0.5, changeFrequency: "monthly" },
] as const;

/** Pages kept out of search results. */
export const privatePaths = ["/login", "/dashboard", "/posts"];
