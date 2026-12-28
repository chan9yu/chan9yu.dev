import { useColorScheme } from "@chan9yu/ui";
import type { PointerEvent } from "react";
import { useEffect, useEffectEvent, useRef } from "react";

import { useMotionAllowed } from "../../../shared/hooks/use-motion-allowed";
import { useViewport } from "../hooks/use-viewport";
import { WallpaperService } from "../services/wallpaper-service";
import { readPalette } from "../utils/wallpaper-palette";

type WallpaperProps = {
	shouldPlayIntro: boolean;
};

export function Wallpaper({ shouldPlayIntro }: WallpaperProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const serviceRef = useRef<WallpaperService>(null);
	const viewport = useViewport();
	const { colorScheme } = useColorScheme();
	const isMotionAllowed = useMotionAllowed();

	const playIntro = useEffectEvent((service: WallpaperService) => {
		if (shouldPlayIntro && isMotionAllowed) {
			service.playIntro();
		}
	});

	useEffect(() => {
		const canvas = canvasRef.current;
		if (canvas === null) {
			throw new Error("바탕화면 canvas가 그려지기 전에 WallpaperService를 만들려 했다");
		}

		const setup = {
			viewport,
			pixelRatio: window.devicePixelRatio,
			palette: readPalette()
		};

		if (serviceRef.current === null) {
			serviceRef.current = new WallpaperService(canvas, setup);
			playIntro(serviceRef.current);
		} else {
			serviceRef.current.update(setup);
		}
	}, [viewport, colorScheme]);

	useEffect(() => {
		return () => {
			serviceRef.current?.stop();
			serviceRef.current = null;
		};
	}, []);

	const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
		serviceRef.current?.pointTo(event.clientX, event.clientY);
	};

	const handlePointerLeave = () => {
		serviceRef.current?.clearPointer();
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
