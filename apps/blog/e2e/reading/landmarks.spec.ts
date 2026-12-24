import { expect, test } from "@playwright/test";

import { findPostWhere } from "../helpers";

test("글 상세의 보조 영역이 스크린 리더 랜드마크 목록에서 서로 구분된다", async ({ page }) => {
	await findPostWhere(
		page,
		async (postPage) =>
			(await postPage.locator("article .prose :is(h2, h3, h4)[id][tabindex='-1']:not([data-footnotes] *)").count()) > 0,
		"랜드마크 검사용 목차 대상 제목이 있는 글이 없다"
	);

	const landmarks = await page.evaluate(() => {
		const getAccessibleName = (element: Element) => {
			const label = element.getAttribute("aria-label");
			if (label) return label;
			const labelledby = element.getAttribute("aria-labelledby");
			if (!labelledby) return null;
			return (
				labelledby
					.split(/\s+/)
					.map((id) => document.getElementById(id)?.textContent?.trim())
					.filter(Boolean)
					.join(" ") || null
			);
		};
		return [...document.querySelectorAll("aside:not([role]), [role='complementary'], nav, [role='navigation']")]
			.filter((element) => element.getBoundingClientRect().height > 0)
			.map((element) => ({ role: element.tagName.toLowerCase(), name: getAccessibleName(element) }));
	});

	const complementaryLandmarks = landmarks.filter((item) => item.role === "aside");
	const unnamedLandmarks = complementaryLandmarks.filter((item) => !item.name);
	expect(unnamedLandmarks, "이름 없는 보조 영역이 여럿이면 목차와 시리즈 안내를 구분할 수 없다").toEqual([]);

	const names = landmarks.map((item) => item.name);
	expect(names, "목차가 랜드마크로 노출되어야 건너뛸 수 있다").toContain("목차");
});
