/** @vitest-environment node */
import * as fs from "node:fs";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { readPost } from "../readPost";

vi.mock("node:fs");

const makeMdx = (slug: string, series: string | null, seriesOrder: number | null) =>
	`---
title: "테스트 포스트"
description: "테스트 설명입니다. 충분한 길이의 설명을 입력합니다."
slug: ${slug}
date: "2026-04-15"
private: false
tags:
  - react
thumbnail: null
series: ${series}
seriesOrder: ${seriesOrder}
---
본문 내용
`;

describe("readPost", () => {
	const mockedReadFileSync = vi.mocked(fs.readFileSync);
	const mockFile = (raw: string) =>
		mockedReadFileSync.mockReturnValue(raw as unknown as ReturnType<typeof fs.readFileSync>);

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("series와 seriesOrder는 함께 있을 때만 통과한다", () => {
		mockFile(makeMdx("series-test", "my-series", null));
		expect(() => readPost("series-test")).toThrow();

		mockFile(makeMdx("series-ok", "my-series", 1));
		const { frontmatter } = readPost("series-ok");
		expect(frontmatter.series).toBe("my-series");
		expect(frontmatter.seriesOrder).toBe(1);
	});
});
