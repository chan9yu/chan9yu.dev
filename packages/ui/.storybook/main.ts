import { defineMain } from "@storybook/react-vite/node";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const MANAGER_HEAD = `
<link rel="icon" type="image/png" sizes="32x32" href="./brand/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="./brand/favicon-16x16.png" />
<style>
	@font-face {
		font-family: "Pretendard Variable";
		src: url("./fonts/PretendardVariable.woff2") format("woff2-variations");
		font-weight: 45 920;
		font-display: swap;
	}
</style>
`;

export default defineMain({
	framework: "@storybook/react-vite",
	stories: [
		"../docs/introduction.mdx",
		"../docs/color.mdx",
		"../docs/typography.mdx",
		"../docs/spacing.mdx",
		"../docs/shadow.mdx",
		"../docs/motion.mdx",
		"../src/**/*.stories.tsx"
	],
	addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
	staticDirs: [
		{ from: "../node_modules/pretendard/dist/web/variable/woff2", to: "/fonts" },
		{ from: "./public", to: "/brand" }
	],
	managerHead: (head) => `${head}${MANAGER_HEAD}`,
	viteFinal: (config) => mergeConfig(config, { plugins: [tailwindcss()] })
});
