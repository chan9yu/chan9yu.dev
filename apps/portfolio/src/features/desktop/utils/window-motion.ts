import { durationMs, easing } from "@dev-blog/ui/tokens";

import type { WindowPhase } from "../hooks/use-window-manager";
import type { Point, Rect } from "./window-geometry";

const EXIT_EASING = "cubic-bezier(0.4, 0, 1, 1)";
const DOCK_MOTION_MS = 200;
const ZOOM_MS = 200;
const REDUCED_FADE_MS = 100;
const INTRO_DELAY_MS = 200;
const OPEN_SCALE = 0.96;
const CLOSE_SCALE = 0.98;
const DOCK_SCALE = 0.04;

interface WindowMotionInput {
	phase: WindowPhase;
	rect: Rect;
	launchPoint: Point | null;
	dockPoint: Point | null;
	isMotionAllowed: boolean;
}

function toOrigin(rect: Rect, point: Point | null) {
	if (point === null) {
		return "center";
	}

	return `${point.x - rect.x}px ${point.y - rect.y}px`;
}

function fadeIn(element: HTMLElement) {
	return element.animate([{ opacity: 0 }, { opacity: 1 }], {
		duration: REDUCED_FADE_MS,
		easing: easing.move,
		fill: "backwards"
	});
}

function scaleFrom(element: HTMLElement, origin: string, scale: number, timing: KeyframeAnimationOptions) {
	return element.animate(
		[
			{ opacity: 0, transform: `scale(${scale})`, transformOrigin: origin },
			{ opacity: 1, transform: "none", transformOrigin: origin }
		],
		{ easing: easing.move, fill: "backwards", ...timing }
	);
}

function scaleTo(element: HTMLElement, origin: string, scale: number, duration: number) {
	return element.animate(
		[
			{ opacity: 1, transform: "none", transformOrigin: origin },
			{ opacity: 0, transform: `scale(${scale})`, transformOrigin: origin }
		],
		{ duration, easing: EXIT_EASING, fill: "forwards" }
	);
}

export function animateWindowPhase(element: HTMLElement, input: WindowMotionInput) {
	const { phase, rect, isMotionAllowed } = input;
	const launchOrigin = toOrigin(rect, input.launchPoint);
	const dockOrigin = toOrigin(rect, input.dockPoint);

	switch (phase) {
		case "intro":
			return scaleFrom(element, "center", OPEN_SCALE, { duration: durationMs.slow, delay: INTRO_DELAY_MS });
		case "opening":
			return isMotionAllowed
				? scaleFrom(element, launchOrigin, OPEN_SCALE, { duration: durationMs.base })
				: fadeIn(element);
		case "restoring":
			return isMotionAllowed
				? scaleFrom(element, dockOrigin, DOCK_SCALE, { duration: DOCK_MOTION_MS })
				: fadeIn(element);
		case "closing":
			return scaleTo(element, "center", CLOSE_SCALE, durationMs.fast);
		case "minimizing":
			return scaleTo(element, dockOrigin, DOCK_SCALE, DOCK_MOTION_MS);
		case "open":
		case "minimized":
			return null;
	}
}

export function animateWindowZoom(element: HTMLElement, from: DOMRect) {
	const to = element.getBoundingClientRect();
	const offsetX = from.left - to.left;
	const offsetY = from.top - to.top;
	const scaleX = from.width / to.width;
	const scaleY = from.height / to.height;

	return element.animate(
		[
			{ transform: `translate(${offsetX}px, ${offsetY}px) scale(${scaleX}, ${scaleY})`, transformOrigin: "0 0" },
			{ transform: "none", transformOrigin: "0 0" }
		],
		{ duration: ZOOM_MS, easing: easing.move }
	);
}
