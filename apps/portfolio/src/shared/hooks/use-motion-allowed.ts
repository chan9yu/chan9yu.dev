import { useSyncExternalStore } from "react";

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
	const motionQuery = window.matchMedia(MOTION_QUERY);
	motionQuery.addEventListener("change", onChange);
	return () => motionQuery.removeEventListener("change", onChange);
}

function getMotionAllowed() {
	return window.matchMedia(MOTION_QUERY).matches;
}

function getServerMotionAllowed() {
	return false;
}

export function useMotionAllowed() {
	return useSyncExternalStore(subscribe, getMotionAllowed, getServerMotionAllowed);
}
