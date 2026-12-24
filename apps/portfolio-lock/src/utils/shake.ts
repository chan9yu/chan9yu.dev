import { durationMs, easing } from "@chan9yu/ui/tokens";

const SHAKE_KEYFRAMES = [0, -6, 6, -6, 6, -6, 6, 0].map((x) => ({ transform: `translateX(${x}px)` }));

const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");

export function shake(element: HTMLElement) {
	if (!motionQuery.matches) {
		return;
	}

	element.animate(SHAKE_KEYFRAMES, {
		duration: durationMs.slow,
		easing: easing.move
	});
}
