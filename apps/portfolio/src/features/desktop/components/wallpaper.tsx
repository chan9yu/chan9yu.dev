import { useColorScheme } from "@dev-blog/ui";
import type { PointerEvent } from "react";
import { useEffect, useEffectEvent, useRef } from "react";

import { useMotionAllowed } from "../hooks/use-motion-allowed";
import { useViewport } from "../hooks/use-viewport";
import type { Rgb, WallpaperPalette, WallpaperRenderer } from "../utils/wallpaper-renderer";
import { createWallpaperRenderer } from "../utils/wallpaper-renderer";

const HEX_COLOR = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;

function readColor(styles: CSSStyleDeclaration, name: string): Rgb {
	const value = styles.getPropertyValue(name).trim();
	const [, red, green, blue] = HEX_COLOR.exec(value) ?? [];
	if (red === undefined || green === undefined || blue === undefined) {
		throw new Error(`바탕화면 색 ${name}의 값 "${value}"를 #rrggbb로 읽지 못했다`);
	}

	return [parseInt(red, 16), parseInt(green, 16), parseInt(blue, 16)];
}

function readPalette(): WallpaperPalette {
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

type WallpaperProps = {
	playsIntro: boolean;
};

export function Wallpaper({ playsIntro }: WallpaperProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const rendererRef = useRef<WallpaperRenderer>(null);
	const viewport = useViewport();
	const { colorScheme } = useColorScheme();
	const isMotionAllowed = useMotionAllowed();

	const playIntro = useEffectEvent((renderer: WallpaperRenderer) => {
		if (playsIntro && isMotionAllowed) {
			renderer.playIntro();
		}
	});

	useEffect(() => {
		const canvas = canvasRef.current;
		if (canvas === null) {
			throw new Error("바탕화면 canvas가 그려지기 전에 렌더러를 만들려 했다");
		}

		const setup = { viewport, pixelRatio: window.devicePixelRatio, palette: readPalette() };
		if (rendererRef.current === null) {
			rendererRef.current = createWallpaperRenderer(canvas, setup);
			playIntro(rendererRef.current);
		} else {
			rendererRef.current.update(setup);
		}
	}, [viewport, colorScheme]);

	useEffect(() => {
		return () => {
			rendererRef.current?.stop();
			rendererRef.current = null;
		};
	}, []);

	const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
		rendererRef.current?.pointTo(event.clientX, event.clientY);
	};

	const handlePointerLeave = () => {
		rendererRef.current?.clearPointer();
	};

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className="fixed inset-0 size-full"
			onPointerMove={isMotionAllowed ? handlePointerMove : undefined}
			onPointerLeave={isMotionAllowed ? handlePointerLeave : undefined}
		/>
	);
}
