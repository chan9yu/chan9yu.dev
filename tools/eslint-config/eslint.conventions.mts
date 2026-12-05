import type { Linter } from "eslint";
import checkFile from "eslint-plugin-check-file";
import importPlugin from "eslint-plugin-import";
import react from "eslint-plugin-react";
import tseslint from "typescript-eslint";

const SOURCE_FILES = ["**/*.{ts,tsx,mts}"];

const DEFAULT_EXPORT_FILES = [
	"**/*.config.{ts,mts}",
	"**/*.d.ts",
	"**/.storybook/**",
	"**/app/**/{page,layout,template,default,loading,not-found,error,global-error}.tsx",
	"**/app/**/{sitemap,robots,manifest}.ts",
	"**/app/**/{icon,apple-icon,opengraph-image,twitter-image}.tsx"
];

const ROUTE_HANDLER_FILES = ["**/app/**/route.{ts,tsx}"];

const NAMING_CONVENTION = [
	{
		selector: "default",
		format: ["camelCase"],
		leadingUnderscore: "forbid",
		trailingUnderscore: "forbid"
	},
	{
		selector: "import",
		format: null
	},
	{
		selector: "variable",
		format: ["camelCase", "UPPER_CASE", "PascalCase"]
	},
	{
		selector: "variable",
		modifiers: ["destructured"],
		format: null
	},
	{
		selector: "function",
		format: ["camelCase", "PascalCase"]
	},
	{
		selector: "parameter",
		format: ["camelCase", "PascalCase"]
	},
	{
		selector: "typeLike",
		format: ["PascalCase"]
	},
	{
		selector: "interface",
		format: ["PascalCase"],
		custom: {
			regex: "^I[A-Z]",
			match: false
		}
	},
	{
		selector: ["objectLiteralProperty", "typeProperty", "objectLiteralMethod", "typeMethod"],
		format: null
	}
];

export function createConventionsConfig(): Linter.Config[] {
	return [
		{
			files: SOURCE_FILES,
			plugins: {
				"@typescript-eslint": tseslint.plugin,
				"check-file": checkFile,
				import: importPlugin,
				react
			},
			languageOptions: {
				parser: tseslint.parser
			},
			settings: {
				react: {
					version: "detect"
				}
			},
			rules: {
				"react/no-multi-comp": "error",
				"react/function-component-definition": [
					"error",
					{
						namedComponents: "function-declaration",
						unnamedComponents: "function-expression"
					}
				],
				"import/no-default-export": "error",
				"check-file/filename-naming-convention": [
					"error",
					{
						"**/*.{ts,tsx,mts}": "KEBAB_CASE"
					},
					{
						ignoreMiddleExtensions: true
					}
				],
				"check-file/folder-naming-convention": [
					"error",
					{
						"src/**/": "NEXT_JS_APP_ROUTER_CASE"
					}
				],
				"@typescript-eslint/naming-convention": ["error", ...NAMING_CONVENTION]
			}
		},
		{
			files: DEFAULT_EXPORT_FILES,
			rules: {
				"import/no-default-export": "off"
			}
		},
		{
			files: ROUTE_HANDLER_FILES,
			rules: {
				"@typescript-eslint/naming-convention": [
					"error",
					...NAMING_CONVENTION,
					{
						selector: "function",
						modifiers: ["exported"],
						format: ["camelCase", "UPPER_CASE"]
					}
				]
			}
		}
	];
}
