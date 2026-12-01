import { expect, test } from "@playwright/test";

import { findPostWhere, loadAllArticleImages } from "./helpers";

test.describe("M7-06 글 읽기 파이프라인", () => {
	test("읽기 진행률이 스크롤 위치에 따라 바뀐다", async ({ page }) => {
		await findPostWhere(
			page,
			(p) => p.evaluate(() => document.documentElement.scrollHeight > window.innerHeight * 2),
			"스크롤할 수 있는 긴 글이 없다"
		);
		const progress = page.getByRole("progressbar", { name: "읽기 진행률" });
		await expect(progress).toHaveAttribute("aria-valuenow", "0");
		await loadAllArticleImages(page);
		await page.evaluate(() => {
			const { scrollHeight, clientHeight } = document.documentElement;
			window.scrollTo({ top: (scrollHeight - clientHeight) / 2, behavior: "instant" });
		});
		await expect(progress).toHaveAttribute("aria-valuenow", "50");
		await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
		await expect(progress).toHaveAttribute("aria-valuenow", "0");
	});

	test("코드 블록이 shiki 토큰으로 하이라이트되어 렌더된다", async ({ page }) => {
		// 언어가 text인 코드 블록은 shiki가 색 토큰을 만들지 않으므로,
		// 첫 블록 대신 하이라이트 토큰이 있는 블록을 찾아야 글 내용과 무관하게 안정적이다
		await findPostWhere(
			page,
			async (p) => (await p.locator("article pre code span[style]").count()) > 0,
			"하이라이트된 코드 블록이 있는 글이 없다"
		);

		const codeBlock = page
			.locator("article pre.shiki")
			.filter({ has: page.locator("code span[style]") })
			.first();
		await expect(codeBlock).toBeVisible();

		await expect(codeBlock.locator("code span[style]").first()).toBeAttached();

		const codeText = (await codeBlock.innerText()).trim();
		expect(codeText).not.toBe("");
	});

	test("본문 이미지를 클릭하면 라이트박스 dialog가 열리고 Escape로 닫힌다", async ({ page }) => {
		const imageButtonName = /확대 보기/;
		await findPostWhere(
			page,
			async (p) => (await p.locator("article").getByRole("button", { name: imageButtonName }).count()) > 0,
			"본문 이미지가 있는 글이 없다"
		);

		await loadAllArticleImages(page);

		await page.locator("article").getByRole("button", { name: imageButtonName }).first().click();

		const lightbox = page.getByRole("dialog", { name: "이미지 확대" });
		await expect(lightbox).toBeVisible();
		await expect(lightbox.locator("img")).toBeVisible();

		await page.keyboard.press("Escape");
		await expect(lightbox).toBeHidden();
	});

	test("표가 있는 글에서 table이 헤더 행과 함께 렌더된다", async ({ page }) => {
		await findPostWhere(page, async (p) => (await p.locator("article table").count()) > 0, "표가 있는 글이 없다");

		const table = page.locator("article").getByRole("table").first();
		await expect(table).toBeVisible();
		await expect(table.getByRole("columnheader").first()).toBeVisible();
		await expect(table.getByRole("row").nth(1)).toBeVisible();
	});
});
