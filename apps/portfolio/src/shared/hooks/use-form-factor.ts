import { useSyncExternalStore } from "react";

export type FormFactor = "desktop" | "tablet" | "mobile";

const desktopQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
const tabletQuery = window.matchMedia("(min-width: 768px)");

function subscribe(onChange: () => void) {
	desktopQuery.addEventListener("change", onChange);
	tabletQuery.addEventListener("change", onChange);

	return () => {
		desktopQuery.removeEventListener("change", onChange);
		tabletQuery.removeEventListener("change", onChange);
	};
}

function getFormFactor(): FormFactor {
	if (desktopQuery.matches) {
		return "desktop";
	}

	return tabletQuery.matches ? "tablet" : "mobile";
}

export function useFormFactor() {
	return useSyncExternalStore(subscribe, getFormFactor);
}
