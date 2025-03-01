import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				primary: "#1B1542",
				secondary: "#FFFFFF1A",
				tertiary: "#513EED",
				accent: "#DFC6C6",
			},
		},
	},
	plugins: [],
};
export default config;
