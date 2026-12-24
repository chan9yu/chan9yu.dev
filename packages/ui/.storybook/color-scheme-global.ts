import type { Decorator } from "@storybook/react-vite";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";

import type { ColorScheme } from "../src/tokens";
import { getSystemColorScheme } from "./theme";

type GlobalsEvent = { globals: Record<string, unknown> };

const listeners = new Set<() => void>();
let current: ColorScheme = getSystemColorScheme();

function applyColorScheme(next: ColorScheme) {
	document.documentElement.classList.toggle("dark", next === "dark");
	if (next === current) return;
	current = next;
	listeners.forEach((listener) => listener());
}

function handleGlobals({ globals }: GlobalsEvent) {
	if (globals.colorScheme === "light" || globals.colorScheme === "dark") {
		applyColorScheme(globals.colorScheme);
	}
}

addons.getChannel().on(SET_GLOBALS, handleGlobals);
addons.getChannel().on(GLOBALS_UPDATED, handleGlobals);

export function subscribeColorScheme(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

export function getColorScheme() {
	return current;
}

export const withColorScheme: Decorator = (Story, context) => {
	handleGlobals(context);
	return Story();
};
