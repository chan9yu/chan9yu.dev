import { resolve } from "node:path";

import { remarkPlugins } from "@dev-blog/mdx/plugins";
import { colorSchemeScript } from "@dev-blog/ui/color-scheme";
import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import type { InlineConfig, Plugin } from "vite";
import { defineConfig } from "vite";

import { remarkSectionOutline } from "./plugins/remark-section-outline.js";
import { verifyContent } from "./plugins/verify-content.js";

function createContentConfig() {
	return {
		resolve: {
			alias: { "@contents": resolve(import.meta.dirname, "../../contents") },
			dedupe: ["react"]
		},
		plugins: [
			{
				enforce: "pre",
				...mdx({
					remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, ...remarkPlugins, remarkSectionOutline]
				})
			}
		]
	} satisfies InlineConfig;
}

function injectColorSchemeScript(): Plugin {
	return {
		name: "color-scheme-script",
		transformIndexHtml: () => [{ tag: "script", children: colorSchemeScript, injectTo: "head" }]
	};
}

const contentConfig = createContentConfig();

export default defineConfig({
	base: "/portfolio/",
	resolve: contentConfig.resolve,
	plugins: [
		...contentConfig.plugins,
		react(),
		tailwindcss(),
		verifyContent(createContentConfig),
		injectColorSchemeScript()
	]
});
