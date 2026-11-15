import type { ColorScheme } from "../tokens";
import { color, durationMs, easing, fontFamily, radiusPx, shadow, spacingUnitPx, textStyle } from "../tokens";

const ROOT_FONT_SIZE_PX = 16;
const INDENT = "\t";

function toRem(px: number) {
	return `${px / ROOT_FONT_SIZE_PX}rem`;
}

function toFontStack(families: readonly string[]) {
	return families.map((family) => (family.includes(" ") ? `"${family}"` : family)).join(", ");
}

function toBlock(selector: string, lines: string[], depth = 0) {
	const indent = INDENT.repeat(depth);
	const body = lines.map((line) => (line === "" ? "" : `${indent}${INDENT}${line}`));

	return [`${indent}${selector} {`, ...body, `${indent}}`].join("\n");
}

function toColorDeclarations(scheme: ColorScheme) {
	return Object.entries(color[scheme]).map(([name, value]) => `--color-${name}: ${value};`);
}

function toTextDeclarations() {
	return Object.entries(textStyle).flatMap(([name, style]) => [
		`--text-${name}: ${toRem(style.fontSizePx)};`,
		`--text-${name}--line-height: ${toRem(style.lineHeightPx)};`,
		`--text-${name}--letter-spacing: ${style.letterSpacingEm}em;`,
		`--text-${name}--font-weight: ${style.fontWeight};`
	]);
}

function toThemeDeclarations() {
	return [
		`--spacing: ${toRem(spacingUnitPx)};`,
		"",
		`--font-sans: ${toFontStack(fontFamily.sans)};`,
		`--font-mono: ${toFontStack(fontFamily.mono)};`,
		"",
		...toColorDeclarations("light"),
		"",
		...toTextDeclarations(),
		"",
		...Object.entries(radiusPx).map(([name, px]) => `--radius-${name}: ${name === "full" ? `${px}px` : toRem(px)};`),
		"",
		...Object.entries(shadow).map(([name, value]) => `--shadow-${name}: ${value};`),
		"",
		...Object.entries(easing).map(([name, value]) => `--ease-${name}: ${value};`),
		...Object.entries(durationMs).map(([name, ms]) => `--duration-${name}: ${ms}ms;`),
		"",
		"--default-transition-duration: var(--duration-fast);",
		"--default-transition-timing-function: var(--ease-out);"
	];
}

function toDurationUtilities() {
	return Object.keys(durationMs).map((name) =>
		toBlock(`@utility duration-${name}`, [`transition-duration: var(--duration-${name});`])
	);
}

export function renderThemeCss() {
	const schemes = [
		toBlock(":root", ["color-scheme: light;"], 1),
		toBlock(".dark", ["color-scheme: dark;", ...toColorDeclarations("dark")], 1)
	];

	return [
		"@custom-variant dark (&:where(.dark, .dark *));",
		toBlock("@theme static", toThemeDeclarations()),
		["@layer theme {", schemes.join("\n\n"), "}"].join("\n"),
		...toDurationUtilities()
	]
		.join("\n\n")
		.concat("\n");
}
