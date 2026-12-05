import { readdirSync } from "node:fs";

import { createBaseConfig } from "@dev-blog/eslint-config/base";
import { createConventionsConfig } from "@dev-blog/eslint-config/conventions";
import { createNextConfig } from "@dev-blog/eslint-config/next";
import type { Linter } from "eslint";
import { defineConfig, globalIgnores } from "eslint/config";

const featureBoundaries = readdirSync(new URL("./src/features/", import.meta.url), { withFileTypes: true })
	.filter((entry) => entry.isDirectory())
	.map(({ name }) => ({ target: `src/features/${name}`, from: "src/features", except: [name] }));

const config: Linter.Config[] = defineConfig([
	...createNextConfig(),
	...createBaseConfig(),
	...createConventionsConfig(),
	{ languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
	{
		files: ["src/**/*.{ts,tsx}"],
		rules: {
			"import/no-restricted-paths": [
				"error",
				{
					basePath: import.meta.dirname,
					zones: [
						{ target: "src/shared", from: ["src/app", "src/features"] },
						{ target: "src/features", from: "src/app" },
						...featureBoundaries
					]
				}
			]
		}
	},
	globalIgnores([".next/**"])
]);

export default config;
