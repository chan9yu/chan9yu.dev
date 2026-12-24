import { createBaseConfig } from "@chan9yu/eslint-config/base";
import { createTypeScriptConfig } from "@chan9yu/eslint-config/typescript";
import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";

const config: Linter.Config[] = defineConfig([
	...createTypeScriptConfig(),
	...createBaseConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } }
]);

export default config;
