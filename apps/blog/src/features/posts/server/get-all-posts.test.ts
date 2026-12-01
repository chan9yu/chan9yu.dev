/** @vitest-environment node */
import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { getAllPosts } from "./get-all-posts";
import { createPostsDirectory, writePost } from "./post-fixtures";

afterEach(() => {
	vi.unstubAllEnvs();
});

describe("getAllPosts", () => {
	it("날짜 내림차순으로 정렬한다", () => {
		const directory = createPostsDirectory();
		writePost(directory, "first", { date: "2026-01-01" });
		writePost(directory, "second", { date: "2026-04-01" });

		expect(getAllPosts().map((post) => post.slug)).toEqual(["second", "first"]);
	});

	it("이름이 @로 시작하는 폴더는 건너뛴다", () => {
		const directory = createPostsDirectory();
		mkdirSync(join(directory, "@template"));
		writePost(directory, "real-post");
		vi.stubEnv("STRICT_FRONTMATTER", "1");

		expect(getAllPosts().map((post) => post.slug)).toEqual(["real-post"]);
	});

	it.each(["malformed-post", "no-file-post"])("일반 빌드는 %s를 건너뛰고 엄격 모드는 오류를 알린다", (slug) => {
		const directory = createPostsDirectory();
		writePost(directory, "valid-post");
		if (slug === "no-file-post") mkdirSync(join(directory, slug));
		else writePost(directory, slug, { title: "" });

		vi.stubEnv("STRICT_FRONTMATTER", "0");
		expect(getAllPosts().map((post) => post.slug)).toEqual(["valid-post"]);

		vi.stubEnv("STRICT_FRONTMATTER", "1");
		expect(() => getAllPosts()).toThrow(slug);
	});
});
