import { createBaseConfig } from "@dev-blog/eslint-config/base";
import { createReactConfig } from "@dev-blog/eslint-config/react";
import type { Linter } from "eslint";
import { defineConfig } from "eslint/config";

const config: Linter.Config[] = defineConfig([
	...createReactConfig(),
	...createBaseConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } }
]);

export default config;
