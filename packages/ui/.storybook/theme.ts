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

export function createTheme(scheme: ColorScheme) {
	const c = color[scheme];

	return create({
		base: scheme,
		brandTitle: createBrandTitle(c["accent-default"]),
		brandUrl: "https://chan9yu.dev",
		brandTarget: "_blank",
		colorPrimary: c["accent-default"],
		colorSecondary: c["accent-default"],
		appBg: c["bg-subtle"],
		appContentBg: c["bg-default"],
		appPreviewBg: c["bg-default"],
		appHoverBg: c["accent-subtle"],
		appBorderColor: c["border-subtle"],
		appBorderRadius: 12,
		fontBase: toFontStack(fontFamily.sans),
		fontCode: toFontStack(fontFamily.mono),
		textColor: c["text-primary"],
		textInverseColor: c["text-inverse"],
		textMutedColor: c["text-secondary"],
		barTextColor: c["text-secondary"],
		barHoverColor: c["accent-default"],
		barSelectedColor: c["accent-default"],
		barBg: c["bg-default"],
		buttonBg: c["bg-default"],
		buttonBorder: c["border-default"],
		booleanBg: c["bg-muted"],
		booleanSelectedBg: c["bg-default"],
		inputBg: c["bg-default"],
		inputBorder: c["border-default"],
		inputTextColor: c["text-primary"],
		inputBorderRadius: 8
	});
}

export function getSystemColorScheme(): ColorScheme {
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
