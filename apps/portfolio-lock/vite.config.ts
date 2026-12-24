import { colorSchemeScript } from "@dev-blog/ui/color-scheme";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

function injectColorSchemeScript(): Plugin {
	return {
		name: "color-scheme-script",
		transformIndexHtml: () => [{ tag: "script", children: colorSchemeScript, injectTo: "head" }]
	};
}

export default defineConfig({
	base: "/portfolio/_lock/",
	publicDir: false,
	plugins: [react(), tailwindcss(), injectColorSchemeScript()]
});
