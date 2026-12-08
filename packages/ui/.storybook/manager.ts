import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/manager-api";

import { createTheme, getSystemColorScheme } from "./theme";

const THEMES = {
	light: createTheme("light"),
	dark: createTheme("dark")
};

addons.setConfig({
	theme: THEMES[getSystemColorScheme()]
});

addons.register("chan9yu/color-scheme-theme", (api) => {
	const handleGlobals = ({ globals }: { globals: Record<string, unknown> }) => {
		if (globals.colorScheme === "light" || globals.colorScheme === "dark") {
			api.setOptions({ theme: THEMES[globals.colorScheme] });
		}
	};

	api.on(SET_GLOBALS, handleGlobals);
	api.on(GLOBALS_UPDATED, handleGlobals);
});
