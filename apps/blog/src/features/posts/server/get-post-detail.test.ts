/** @vitest-environment node */
import { describe, expect, it } from "vitest";

import { getPostDetail } from "./get-post-detail";
import { createPostsDirectory, writePost } from "./post-fixtures";

describe("getPostDetail", () => {
	it("contentMdx에 frontmatter를 제외한 본문이 담긴다", () => {
		writePost(createPostsDirectory(), "body-post");

		expect(getPostDetail("body-post")?.contentMdx.trim()).toBe("## 첫 절\n\n본문입니다.");
	});

	it("파일이 없거나 frontmatter 검증에 실패하면 null을 반환한다", () => {
		writePost(createPostsDirectory(), "bad-post", { description: "" });

		expect(getPostDetail("non-existent")).toBeNull();
		expect(getPostDetail("bad-post")).toBeNull();
	});

	it("비공개 글도 직접 주소로 읽을 수 있다", () => {
		writePost(createPostsDirectory(), "private-post", { private: true });

		expect(getPostDetail("private-post")?.private).toBe(true);
	});
});
