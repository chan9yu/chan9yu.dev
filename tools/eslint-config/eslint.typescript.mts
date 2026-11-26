import js from "@eslint/js";
import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export function createTypeScriptConfig(): Linter.Config[] {
	return defineConfig([
		{
			files: ["**/*.{ts,mts}"],
			extends: [js.configs.recommended, tseslint.configs.recommended]
		}
	]);
}
