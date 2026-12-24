import type { Linter } from "eslint";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export function createNextConfig(): Linter.Config[] {
	return [
		...nextVitals,
		...nextTs,
		{
			rules: {
				"@next/next/no-img-element": "off"
			}
		}
	];
}
