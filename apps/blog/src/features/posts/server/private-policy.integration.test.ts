/** @vitest-environment node */
import { beforeEach, describe, expect, it } from "vitest";

import { getAllPosts } from "./get-all-posts";
import { getPublicPosts } from "./get-public-posts";
import { createPostsDirectory, writePost } from "./post-fixtures";

describe("글 공개 범위", () => {
	beforeEach(() => {
		const directory = createPostsDirectory();
		writePost(directory, "public-a", { date: "2026-04-03" });
		writePost(directory, "public-b", { date: "2026-04-02" });
		writePost(directory, "private-x", { private: true });
	});

	it("공개 글 목록에서 비공개 글을 제외한다", () => {
		expect(getPublicPosts().map((post) => post.slug)).toEqual(["public-a", "public-b"]);
	});

	it("includePrivate을 켜면 비공개 글도 포함한다", () => {
		const posts = getAllPosts({ includePrivate: true });
		expect(posts.map((post) => post.slug)).toEqual(["public-a", "public-b", "private-x"]);
	});
});
