import { createBaseConfig } from "@chan9yu/eslint-config/base";
import { createConventionsConfig } from "@chan9yu/eslint-config/conventions";
import { createReactConfig } from "@chan9yu/eslint-config/react";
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
