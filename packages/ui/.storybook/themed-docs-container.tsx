import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import { useSyncExternalStore } from "react";

import { getColorScheme, subscribeColorScheme } from "./color-scheme-global";
import { createTheme } from "./theme";

const THEMES = {
	light: createTheme("light"),
	dark: createTheme("dark")
};

export function ThemedDocsContainer(props: DocsContainerProps) {
	const colorScheme = useSyncExternalStore(subscribeColorScheme, getColorScheme);

	return <DocsContainer {...props} theme={THEMES[colorScheme]} />;
}
