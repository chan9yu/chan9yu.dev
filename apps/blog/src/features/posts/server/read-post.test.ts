/** @vitest-environment node */
import { describe, expect, it } from "vitest";

import { createPostsDirectory, writePost } from "./post-fixtures";
import { readPost } from "./read-post";

describe("readPost", () => {
	it("series와 seriesOrder는 함께 있을 때만 통과한다", () => {
		const directory = createPostsDirectory();
		writePost(directory, "series-test", { series: "my-series" });
		writePost(directory, "series-ok", { series: "my-series", seriesOrder: 1 });

		expect(() => readPost("series-test")).toThrow(/seriesOrder/);
		expect(readPost("series-ok").frontmatter).toMatchObject({ series: "my-series", seriesOrder: 1 });
	});

	it("글 주소와 폴더 이름이 다르면 빌드 중에 알린다", () => {
		writePost(createPostsDirectory(), "old-name", { slug: "new-name" });
		expect(() => readPost("old-name")).toThrow(/new-name.*old-name/);
	});
});
