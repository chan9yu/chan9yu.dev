import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { onTestFinished, vi } from "vitest";

import type { PostFrontmatter } from "@/shared/types/frontmatter";

import * as paths from "./paths";

export function createPostsDirectory() {
	const directory = mkdtempSync(join(tmpdir(), "blog-posts-"));
	const postsPath = vi.spyOn(paths, "POSTS_DIR", "get").mockReturnValue(directory);

	onTestFinished(() => {
		postsPath.mockRestore();
		rmSync(directory, { recursive: true, force: true });
	});

	return directory;
}

export function writePost(directory: string, slug: string, fields: Partial<PostFrontmatter> = {}) {
	const folder = join(directory, slug);
	mkdirSync(folder);
	const frontmatter = { slug, title: "테스트 글", description: "글 설명입니다.", date: "2026-04-01", ...fields };
	writeFileSync(
		join(folder, "index.mdx"),
		["---", JSON.stringify(frontmatter), "---", "## 첫 절", "", "본문입니다."].join("\n")
	);
}
