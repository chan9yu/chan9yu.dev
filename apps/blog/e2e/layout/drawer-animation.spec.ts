import { expect, test } from "@playwright/test";

import { gotoAndWaitForHydration } from "../helpers";

const MOBILE_VIEWPORT = { width: 390, height: 844 };

test.describe("모바일 서랍 등장 애니메이션", () => {
	test.use({ viewport: MOBILE_VIEWPORT });

	test("패널이 화면 밖에서 제자리로 미끄러져 들어온다", async ({ page }) => {
		await gotoAndWaitForHydration(page, "/");

		const capture = await page.evaluateHandle(() => {
			const positions = new Promise<number[]>((resolve) => {
				const samples: number[] = [];
				const measure = () => {
					const panel = document.querySelector("dialog[open] > *");
					if (panel) {
						samples.push(Math.round(panel.getBoundingClientRect().x));
						if (panel.getAnimations().length === 0) {
							resolve(samples);
							return;
						}
					}
					requestAnimationFrame(measure);
				};
				requestAnimationFrame(measure);
			});
			return { positions };
		});

		await page.getByRole("button", { name: "메뉴 열기" }).click();

		const drawer = page.getByRole("dialog", { name: "메뉴" });
		await expect(drawer).toBeVisible();

		const navLinkCount = await drawer.getByRole("link").count();
		expect(navLinkCount, "서랍에 네비게이션 링크가 없다").toBeGreaterThan(0);

		const positions = await capture.evaluate(({ positions }) => positions);
		const distinct = new Set(positions);
		expect(
			distinct.size,
			`패널이 ${[...distinct].join(", ")} 한 자리에만 있으면 등장 애니메이션 없이 튀어나온 것이다`
		).toBeGreaterThan(2);

		const rightmost = Math.max(...positions);
		const settled = positions.at(-1) ?? rightmost;
		expect(rightmost, "패널이 처음부터 제자리에 있으면 밖에서 들어온 것이 아니다").toBeGreaterThan(settled);
		expect(settled, "멈춘 위치가 화면 안쪽이어야 한다").toBeLessThanOrEqual(MOBILE_VIEWPORT.width - 100);
	});
});
