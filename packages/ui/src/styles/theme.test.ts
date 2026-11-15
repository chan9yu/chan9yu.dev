import { format, resolveConfig } from "prettier";
import { expect, test } from "vitest";

import { renderThemeCss } from "./theme";

const THEME_CSS_PATH = `${import.meta.dirname}/theme.css`;

test("theme.css가 토큰에서 만든 CSS와 같다", async () => {
	const config = await resolveConfig(THEME_CSS_PATH);
	const css = await format(renderThemeCss(), { ...config, filepath: THEME_CSS_PATH });

	await expect(css).toMatchFileSnapshot(THEME_CSS_PATH);
});
