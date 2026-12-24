import { expect, test } from "@playwright/test";

import { gotoAndWaitForHydration, HYDRATION_TIMEOUT_MS } from "../helpers";

test.describe("M7-02 Cmd+K 검색 스모크", () => {
	test("검색 단축키로 검색 모달이 열리고 결과 클릭 시 상세로 이동한다", async ({ page }) => {
		await gotoAndWaitForHydration(page, "/posts");
		const post = page.locator('main a[href^="/posts/"]').first();
		const href = await post.getAttribute("href");
		if (!href) throw new Error("내부 글의 주소가 없습니다.");
		const title = await post.getByRole("heading").innerText();

		await page.keyboard.press("ControlOrMeta+k");

		const dialog = page.getByRole("dialog");
		await expect(dialog).toBeVisible({ timeout: HYDRATION_TIMEOUT_MS });

		await dialog.getByLabel("검색어").fill(title);

		const results = dialog.getByRole("list", { name: "검색 결과" });
		await results.locator(`a[href="${href}"]`).click();

		await expect(page).toHaveURL(href);
	});
});

test("가로 화면에서 검색 추천의 첫 링크와 마지막 링크 사이로 초점이 순환한다", async ({ page }) => {
	await page.setViewportSize({ width: 844, height: 390 });
	await gotoAndWaitForHydration(page, "/");
	await page.getByRole("button", { name: "검색 열기" }).click();
	const dialog = page.getByRole("dialog", { name: "포스트 검색" });
	await expect(dialog.getByLabel("검색어")).toBeFocused({ timeout: HYDRATION_TIMEOUT_MS });
	const links = dialog.getByRole("link");
	await page.keyboard.press("ArrowDown");
	await expect(links.first()).toBeFocused();
	await page.keyboard.press("ArrowUp");
	await expect(links.last()).toBeFocused();
	await expect(links.last()).toBeInViewport();
	await page.keyboard.press("ArrowDown");
	await expect(links.first()).toBeFocused();
});
