import type { Rgb, WallpaperPalette } from "../services/wallpaper-service";

const HEX_COLOR = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;

function readColor(styles: CSSStyleDeclaration, name: string): Rgb {
	const value = styles.getPropertyValue(name).trim();
	const [, red, green, blue] = HEX_COLOR.exec(value) ?? [];
	if (red === undefined || green === undefined || blue === undefined) {
		throw new Error(`바탕화면 색 ${name}의 값 "${value}"를 #rrggbb로 읽지 못했다`);
	}

	return [parseInt(red, 16), parseInt(green, 16), parseInt(blue, 16)];
}

export function readPalette(): WallpaperPalette {
	const styles = getComputedStyle(document.documentElement);

	return {
		cell: readColor(styles, "--color-desktop-cell"),
		lit: readColor(styles, "--color-desktop-lit"),
		grass: [
			readColor(styles, "--color-grass-1"),
			readColor(styles, "--color-grass-2"),
			readColor(styles, "--color-grass-3"),
			readColor(styles, "--color-grass-4")
		]
	};
}
