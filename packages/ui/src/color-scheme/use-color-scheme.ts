"use client";

import { useSyncExternalStore } from "react";

import type { ColorScheme } from "./color-scheme";
import { COLOR_SCHEME_STORAGE_KEY, SYSTEM_DARK_QUERY } from "./color-scheme";

const DISABLE_TRANSITIONS_CSS = "*,*::before,*::after{transition:none!important}";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function readStoredColorScheme(): ColorScheme | null {
	const stored = localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
	const colorScheme = stored === "light" || stored === "dark" ? stored : null;

	return colorScheme;
}

function applyColorScheme(scheme: ColorScheme) {
	if (getSnapshot() === scheme) return;

	const transitionStyle = document.createElement("style");
	transitionStyle.textContent = DISABLE_TRANSITIONS_CSS;
	document.head.append(transitionStyle);

	document.documentElement.classList.toggle("dark", scheme === "dark");

	// 전환을 끈 채로 스타일을 계산해야 색이 바로 바뀐다. 이 읽기를 빼면 style을 지운 뒤에 계산해 transition이 돈다
	window.getComputedStyle(document.body).getPropertyValue("color");
	transitionStyle.remove();
}

function subscribe(onChange: () => void) {
	const classObserver = new MutationObserver(onChange);
	classObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

	const systemDarkQuery = window.matchMedia(SYSTEM_DARK_QUERY);

	const handleSystemSchemeChange = () => {
		if (readStoredColorScheme() === null) {
			applyColorScheme(systemDarkQuery.matches ? "dark" : "light");
		}
	};

	const handleStorageChange = (event: StorageEvent) => {
		if (event.storageArea !== localStorage) {
			return;
		}

		if (event.key !== null && event.key !== COLOR_SCHEME_STORAGE_KEY) {
			return;
		}

		applyColorScheme(readStoredColorScheme() ?? (systemDarkQuery.matches ? "dark" : "light"));
	};

	systemDarkQuery.addEventListener("change", handleSystemSchemeChange);
	window.addEventListener("storage", handleStorageChange);

	return () => {
		classObserver.disconnect();
		systemDarkQuery.removeEventListener("change", handleSystemSchemeChange);
		window.removeEventListener("storage", handleStorageChange);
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

	const canAnimateTransition =
		typeof document.startViewTransition === "function" && !window.matchMedia(REDUCED_MOTION_QUERY).matches;

	if (!canAnimateTransition) {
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
