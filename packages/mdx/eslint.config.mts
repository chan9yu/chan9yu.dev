import { createBaseConfig } from "@dev-blog/eslint-config/base";
import { createTypeScriptConfig } from "@dev-blog/eslint-config/typescript";
import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";

const config: Linter.Config[] = defineConfig([
	...createTypeScriptConfig(),
	...createBaseConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } }
]);

export default config;
