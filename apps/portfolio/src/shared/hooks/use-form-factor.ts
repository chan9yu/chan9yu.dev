import { useSyncExternalStore } from "react";

type FormFactor = "desktop" | "tablet" | "mobile";

const desktopQuery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
const tabletQuery = window.matchMedia("(min-width: 768px)");

// 인쇄 중에는 포인터 조건이 달라져 열린 창이 로딩 화면으로 바뀌므로 직전 화면을 유지한다
const printQuery = window.matchMedia("print");
let screenFormFactor = getFormFactor();

function subscribe(onChange: () => void) {
	const handleChange = () => {
		if (!printQuery.matches) {
			screenFormFactor = getFormFactor();
			onChange();
		}
	};
	handleChange();
	printQuery.addEventListener("change", handleChange);
	desktopQuery.addEventListener("change", handleChange);
	tabletQuery.addEventListener("change", handleChange);

	return () => {
		printQuery.removeEventListener("change", handleChange);
		desktopQuery.removeEventListener("change", handleChange);
		tabletQuery.removeEventListener("change", handleChange);
	};
}

function getFormFactor(): FormFactor {
	if (desktopQuery.matches) {
		return "desktop";
	}

	return tabletQuery.matches ? "tablet" : "mobile";
}

export function useFormFactor() {
	return useSyncExternalStore(subscribe, () => screenFormFactor);
}
