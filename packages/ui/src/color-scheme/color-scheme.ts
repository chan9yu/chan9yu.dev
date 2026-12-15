export type { ColorScheme } from "../tokens/color.js";

export const COLOR_SCHEME_STORAGE_KEY = "theme";
export const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

export const colorSchemeScript = `(() => {
	const stored = localStorage.getItem("${COLOR_SCHEME_STORAGE_KEY}");
	const isDark = stored === "dark" || (stored !== "light" && window.matchMedia("${SYSTEM_DARK_QUERY}").matches);
	document.documentElement.classList.toggle("dark", isDark);
})();`;
