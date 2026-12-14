import type { Linter } from "eslint";
import prettierConfig from "eslint-config-prettier/flat";
import simpleImportSort from "eslint-plugin-simple-import-sort";

export function createBaseConfig(): Linter.Config[] {
	return [
		{
			plugins: {
				"simple-import-sort": simpleImportSort
			},
			rules: {
				"simple-import-sort/imports": "error",
				"simple-import-sort/exports": "error"
			}
		},
		prettierConfig
	];
}
