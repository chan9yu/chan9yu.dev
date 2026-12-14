import js from "@eslint/js";
import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

export function createReactConfig(): Linter.Config[] {
	return defineConfig([
		{
			files: ["**/*.{ts,tsx,mts}"],
			extends: [
				js.configs.recommended,
				tseslint.configs.recommended,
				reactHooks.configs.flat.recommended,
				reactRefresh.configs.vite()
			],
			languageOptions: {
				globals: globals.browser
			}
		}
	]);
}
