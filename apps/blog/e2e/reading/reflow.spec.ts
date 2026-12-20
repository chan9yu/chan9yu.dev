import { expect, test } from "@playwright/test";

import { findPostWhere } from "../helpers";

const NARROW_VIEWPORT = { width: 320, height: 512 };

test.describe("400% 확대 리플로우", () => {
	test.use({ viewport: NARROW_VIEWPORT });

	test("표나 코드 블록이 있는 글에서도 가로 스크롤이 생기지 않는다", async ({ page }) => {
		await findPostWhere(
			page,
			async (postPage) => (await postPage.locator("article .prose :is(table, pre)").count()) > 0,
			"리플로우 검사용 표나 코드 블록이 있는 글이 없다"
		);

		const size = await page.evaluate(() => ({
			scrollWidth: document.documentElement.scrollWidth,
			clientWidth: document.documentElement.clientWidth
		}));

		expect(
			size.scrollWidth,
			`320px 폭에서 가로 스크롤이 생기면 WCAG 1.4.10 위반이다 (${size.scrollWidth} > ${size.clientWidth})`
		).toBeLessThanOrEqual(size.clientWidth + 1);
	});
});
