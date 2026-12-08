import "./preview.css";

import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";

import { withColorScheme } from "./color-scheme-global";
import { getSystemColorScheme } from "./theme";
import { ThemedDocsContainer } from "./themed-docs-container";

const systemColorScheme = getSystemColorScheme();

export default definePreview({
	addons: [addonDocs(), addonA11y()],
	tags: ["autodocs"],
	globalTypes: {
		colorScheme: {
			description: "화면 모드",
			toolbar: {
				title: "화면 모드",
				icon: "mirror",
				items: [
					{ value: "light", title: "밝은 화면" },
					{ value: "dark", title: "어두운 화면" }
				],
				dynamicTitle: true
			}
		}
	},
	initialGlobals: {
		colorScheme: systemColorScheme
	},
	decorators: [withColorScheme],
	parameters: {
		a11y: {
			test: "todo"
		},
		docs: {
			container: ThemedDocsContainer
		}
	}
});
