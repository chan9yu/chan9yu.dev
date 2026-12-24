import { create } from "storybook/theming/create";

import { color, type ColorScheme, fontFamily } from "../src/tokens";

function toFontStack(families: readonly string[]) {
	return families.map((family) => (family.includes(" ") ? `"${family}"` : family)).join(", ");
}

const LOGO_MARK_PATH = "M123.38 100.86L70.24 156.7L123.38 212.53M193.62 100.86L246.76 156.7L193.62 212.53";

function createBrandTitle(accent: string) {
	return [
		'<span style="display:inline-flex;align-items:center;gap:8px">',
		`<svg width="22" height="22" viewBox="53.5 51.7 210 210" fill="none" aria-hidden="true"><path d="${LOGO_MARK_PATH}" stroke="${accent}" stroke-width="30.62" stroke-linecap="round" stroke-linejoin="round" /></svg>`,
		'<span style="font-weight:700">&lt;chan9yu /&gt;</span>',
		`<span style="font-weight:600;color:${accent}">UI</span>`,
		"</span>"
	].join("");
}

function createTheme(scheme: ColorScheme) {
	const themeColors = color[scheme];

	return create({
		base: scheme,
		brandTitle: createBrandTitle(themeColors["accent-default"]),
		brandUrl: "https://chan9yu.dev",
		brandTarget: "_blank",
		colorPrimary: themeColors["accent-default"],
		colorSecondary: themeColors["accent-default"],
		appBg: themeColors["bg-subtle"],
		appContentBg: themeColors["bg-default"],
		appPreviewBg: themeColors["bg-default"],
		appHoverBg: themeColors["accent-subtle"],
		appBorderColor: themeColors["border-subtle"],
		appBorderRadius: 12,
		fontBase: toFontStack(fontFamily.sans),
		fontCode: toFontStack(fontFamily.mono),
		textColor: themeColors["text-primary"],
		textInverseColor: themeColors["text-inverse"],
		textMutedColor: themeColors["text-secondary"],
		barTextColor: themeColors["text-secondary"],
		barHoverColor: themeColors["accent-default"],
		barSelectedColor: themeColors["accent-default"],
		barBg: themeColors["bg-default"],
		buttonBg: themeColors["bg-default"],
		buttonBorder: themeColors["border-default"],
		booleanBg: themeColors["bg-muted"],
		booleanSelectedBg: themeColors["bg-default"],
		inputBg: themeColors["bg-default"],
		inputBorder: themeColors["border-default"],
		inputTextColor: themeColors["text-primary"],
		inputBorderRadius: 8
	});
}

export const THEMES = {
	light: createTheme("light"),
	dark: createTheme("dark")
};

export function getSystemColorScheme(): ColorScheme {
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
