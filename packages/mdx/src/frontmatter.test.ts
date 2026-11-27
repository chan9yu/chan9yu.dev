import { describe, expect, it } from "vitest";
import { z } from "zod";
import * as zm from "zod/mini";

import { parseFrontmatter } from "./frontmatter.ts";

describe("parseFrontmatter", () => {
	it("zod와 zod/mini 스키마 모두 기본값을 채운 출력을 돌려준다", () => {
		const classic = z.object({ title: z.string(), series: z.string().nullable().default(null) });
		const mini = zm.object({ title: zm.string(), series: zm._default(zm.nullable(zm.string()), null) });

		expect(parseFrontmatter(classic, { title: "제목" }, "a.mdx")).toEqual({ title: "제목", series: null });
		expect(parseFrontmatter(mini, { title: "제목" }, "b.mdx")).toEqual({ title: "제목", series: null });
	});

	it("검증에 실패하면 어느 파일인지 오류에 담는다", () => {
		const schema = z.object({ title: z.string() });

		expect(() => parseFrontmatter(schema, {}, "posts/hello/index.mdx")).toThrow("posts/hello/index.mdx");
	});
});
