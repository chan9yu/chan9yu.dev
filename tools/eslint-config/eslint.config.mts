import { createBaseConfig } from "@dev-blog/eslint-config/base";
import type { Linter } from "eslint";
import nextTs from "eslint-config-next/typescript";

const config: Linter.Config[] = [
	...nextTs,
	...createBaseConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } }
];

export default config;
