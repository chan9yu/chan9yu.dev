import { describe, expect, it } from "vitest";

import { extractToc } from "./plugins.ts";

describe("extractToc", () => {
	it("h1부터 h3까지 본문 순서대로 뽑고 코드 블록 안의 제목은 뺀다", () => {
		const body = "# 제목\n\n## 섹션\n\n### 하위\n\n#### 너무 깊음\n\n```md\n## 코드 안 제목\n```\n";

		expect(extractToc(body)).toEqual([
			{ id: "제목", level: 1, text: "제목" },
			{ id: "섹션", level: 2, text: "섹션" },
			{ id: "하위", level: 3, text: "하위" }
		]);
	});

	it("같은 제목이 다시 나오면 h4까지 세어 rehype-slug와 같은 번호를 붙인다", () => {
		const body = "## 예시\n\n#### 예시\n\n## 예시\n";

		expect(extractToc(body).map((item) => item.id)).toEqual(["예시", "예시-2"]);
	});

	it("조사가 붙은 굵게와 링크는 글자만 남긴다", () => {
		const body = '## **"인용"**이다\n\n## [링크](https://example.com)와 설명\n';

		expect(extractToc(body)).toEqual([
			{ id: "인용이다", level: 2, text: '"인용"이다' },
			{ id: "링크와-설명", level: 2, text: "링크와 설명" }
		]);
	});
});
