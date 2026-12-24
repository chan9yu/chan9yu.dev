import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { readFrontmatter } from "./node.ts";

describe("readFrontmatter", () => {
	let dir = "";

	afterEach(() => {
		rmSync(dir, { recursive: true, force: true });
	});

	it("따옴표 없는 날짜를 Date로 바꾸지 않고 문자열로 둔다", () => {
		dir = mkdtempSync(join(tmpdir(), "mdx-"));
		const filePath = join(dir, "index.mdx");
		writeFileSync(filePath, "---\ntitle: 제목\ndate: 2026-04-15\n---\n본문\n");

		expect(readFrontmatter(filePath)).toEqual({ title: "제목", date: "2026-04-15" });
	});
});
