import { useSyncExternalStore } from "react";

export type Viewport = {
	width: number;
	height: number;
};

let snapshot: Viewport = {
	width: window.innerWidth,
	height: window.innerHeight
};

function subscribe(onChange: () => void) {
	window.addEventListener("resize", onChange);

	return () => {
		window.removeEventListener("resize", onChange);
	};
}

function getViewport() {
	const isViewportUnchanged = snapshot.width === window.innerWidth && snapshot.height === window.innerHeight;
	if (!isViewportUnchanged) {
		snapshot = {
			width: window.innerWidth,
			height: window.innerHeight
		};
	}

	return snapshot;
}

export function useViewport() {
	return useSyncExternalStore(subscribe, getViewport);
}
