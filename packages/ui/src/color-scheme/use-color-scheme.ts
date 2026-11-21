"use client";

import { useSyncExternalStore } from "react";

import type { ColorScheme } from "./color-scheme";
import { COLOR_SCHEME_STORAGE_KEY, SYSTEM_DARK_QUERY } from "./color-scheme";

const DISABLE_TRANSITIONS_CSS = "*,*::before,*::after{transition:none!important}";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readStoredColorScheme(): ColorScheme | null {
	const stored = localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
	return stored === "light" || stored === "dark" ? stored : null;
}

function applyColorScheme(scheme: ColorScheme) {
	if (getSnapshot() === scheme) return;

	const style = document.createElement("style");
	style.textContent = DISABLE_TRANSITIONS_CSS;
	document.head.append(style);

	document.documentElement.classList.toggle("dark", scheme === "dark");

	// 전환을 끈 채로 스타일을 계산해야 색이 바로 바뀐다. 이 읽기를 빼면 style을 지운 뒤에 계산해 transition이 돈다
	window.getComputedStyle(document.body).getPropertyValue("color");
	style.remove();
}

function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

	const systemDark = window.matchMedia(SYSTEM_DARK_QUERY);

	const followSystem = () => {
		if (readStoredColorScheme() === null) applyColorScheme(systemDark.matches ? "dark" : "light");
	};

	const followOtherTab = (event: StorageEvent) => {
		if (event.key !== COLOR_SCHEME_STORAGE_KEY) return;
		applyColorScheme(readStoredColorScheme() ?? (systemDark.matches ? "dark" : "light"));
	};

	systemDark.addEventListener("change", followSystem);
	window.addEventListener("storage", followOtherTab);

	return () => {
		observer.disconnect();
		systemDark.removeEventListener("change", followSystem);
		window.removeEventListener("storage", followOtherTab);
	};
}

function getSnapshot(): ColorScheme {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot() {
	return null;
}

function setColorScheme(scheme: ColorScheme) {
	localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, scheme);

	const canAnimate =
		typeof document.startViewTransition === "function" && !window.matchMedia(REDUCED_MOTION_QUERY).matches;
	if (!canAnimate) {
		applyColorScheme(scheme);
		return;
	}

	const root = document.documentElement;
	root.dataset.colorSchemeTransition = "";
	const transition = document.startViewTransition(() => {
		applyColorScheme(scheme);
	});
	void transition.finished.finally(() => {
		delete root.dataset.colorSchemeTransition;
	});
}

export function useColorScheme() {
	const colorScheme = useSyncExternalStore<ColorScheme | null>(subscribe, getSnapshot, getServerSnapshot);

	return {
		colorScheme,
		setColorScheme
	};
}
