import { useSyncExternalStore } from "react";

const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");

function subscribe(onChange: () => void) {
	motionQuery.addEventListener("change", onChange);

	return () => motionQuery.removeEventListener("change", onChange);
}

function getMotionAllowed() {
	return motionQuery.matches;
}

export function useMotionAllowed() {
	return useSyncExternalStore(subscribe, getMotionAllowed);
}
