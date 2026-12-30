import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
	{ ignores: [".next/**", "next-env.d.ts"] },
	...next,
	...typescript,
	{
		// three.js objects are mutated by design, and three ships without types here.
		files: ["src/components/StereoScene.tsx", "src/components/Particles.tsx", "src/components/card3d.tsx"],
		rules: {
			"@typescript-eslint/ban-ts-comment": "off",
			"react-hooks/immutability": "off",
			"react-hooks/purity": "off",
		},
	},
	{
		// Copied from react-bits, kept as published.
		files: ["src/components/LogoLoop.tsx"],
		rules: { "@typescript-eslint/no-explicit-any": "off" },
	},
];

export default config;
