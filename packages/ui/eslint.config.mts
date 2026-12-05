import { createBaseConfig } from "@dev-blog/eslint-config/base";
import { createConventionsConfig } from "@dev-blog/eslint-config/conventions";
import { createReactConfig } from "@dev-blog/eslint-config/react";
import type { Linter } from "eslint";
import { defineConfig, globalIgnores } from "eslint/config";

const config: Linter.Config[] = defineConfig([
	...createReactConfig(),
	...createBaseConfig(),
	...createConventionsConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
	globalIgnores(["storybook-static/**"])
]);

export default config;
