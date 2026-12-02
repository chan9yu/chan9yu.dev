/** @vitest-environment node */
import { expect, test } from "vitest";

import { extractMetadata } from "./sync-external-posts.mjs";

const published = "2025-07-28T09:12:34.567+09:00";
const html = `
	<meta property="og:title" content="첫 글">
	<meta property="og:description" content="글 설명">
	<meta property="article:published_time" content="${published}">
`;

test("같은 날 발행한 글을 정렬할 수 있도록 발행 시각과 시간대를 그대로 둔다", () => {
	expect(extractMetadata(html).date).toBe(published);
});

test("head에 썸네일이 없으면 본문 이미지를 쓰지 않고 null을 준다", () => {
	const body = '<body><meta property="og:image" content="https://example.com/body.png"></body>';
	expect(extractMetadata(html + body).thumbnail).toBeNull();
});

test("제목이 없거나 설명이 공백뿐이면 누락된 속성을 알린다", () => {
	expect(() => extractMetadata(html.replace("og:title", "twitter:title"))).toThrow("og:title");
	expect(() => extractMetadata(html.replace("글 설명", " "))).toThrow("og:description");
});

test("발행 시각이 없거나 유효하지 않으면 동기화를 중단한다", () => {
	for (const invalid of ["", "2025-02-30T15:00:00Z", "2025-12-31T15:00:00"]) {
		expect(() => extractMetadata(html.replace(published, invalid))).toThrow("article:published_time");
	}
});
