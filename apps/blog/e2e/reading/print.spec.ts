import { expect, test } from "@playwright/test";

import { SCROLL_THRESHOLD } from "../../src/shared/constants/scroll-to-top";
import { findPostWhere } from "../helpers";

test("화면 조작용 고정 요소가 인쇄물에 남지 않는다", async ({ page }) => {
	await findPostWhere(
		page,
		(postPage) =>
			postPage.evaluate(
				(threshold) => document.documentElement.scrollHeight - document.documentElement.clientHeight > threshold,
				SCROLL_THRESHOLD
			),
		"인쇄 검사용으로 맨 위로 이동 버튼의 표시 기준보다 길게 스크롤할 수 있는 글이 없다"
	);

	await page.evaluate(() => window.scrollTo(0, 3000));
	await expect(page.getByRole("button", { name: "맨 위로 이동" })).toBeVisible();

	await page.emulateMedia({ media: "print" });

	const pinnedElements = await page.evaluate(() =>
		[...document.querySelectorAll("body > *")]
			.filter((element) => {
				const style = getComputedStyle(element);
				const isPinned = style.position === "fixed" || style.position === "sticky";
				const isRendered =
					style.display !== "none" &&
					style.visibility !== "hidden" &&
					style.opacity !== "0" &&
					element.getBoundingClientRect().height > 0;
				return isPinned && isRendered;
			})
			.map((element) =>
				(element.getAttribute("aria-label") || element.textContent || element.tagName).trim().slice(0, 24)
			)
	);

	expect(pinnedElements, "고정 요소는 인쇄에서 페이지마다 다시 그려져 본문을 끊는다").toEqual([]);

	await page.emulateMedia({ media: "screen" });
	await expect(
		page.getByRole("button", { name: "맨 위로 이동" }),
		"인쇄용으로 숨기다가 화면에서까지 사라지면 안 된다"
	).toBeVisible();
});
