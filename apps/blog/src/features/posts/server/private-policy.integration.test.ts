/** @vitest-environment node */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

import { PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";

import config from "../../../../next.config";
import { getAllPosts } from "./get-all-posts";
import { getPublicPosts } from "./get-public-posts";
import * as paths from "./paths";
import { createPostsDirectory, writePost } from "./post-fixtures";

describe("글 공개 범위", () => {
	let directory = "";

	beforeEach(() => {
		directory = createPostsDirectory();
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

	it("프로덕션 빌드가 서버 코드에 넣는 공개 글 목록에서도 비공개 글을 제외한다", async () => {
		const externalPostsFile = join(directory, "external-posts.json");
		writeFileSync(externalPostsFile, "[]");
		const externalPostsPath = vi.spyOn(paths, "EXTERNAL_POSTS_FILE", "get").mockReturnValue(externalPostsFile);
		onTestFinished(() => externalPostsPath.mockRestore());

		const nextConfig = await config(PHASE_PRODUCTION_BUILD);
		const injected: { slug: string }[] = JSON.parse(String(nextConfig.compiler?.defineServer?.BLOG_PUBLIC_POSTS));

		expect(injected.map((post) => post.slug)).toEqual(["public-a", "public-b"]);
	});
});
