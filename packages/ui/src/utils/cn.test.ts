import { expect, test } from "vitest";

import { cn } from "./cn";

test("cn이 글자 스타일 토큰과 글자 색 토큰을 다른 묶음으로 보고 둘 다 남긴다", () => {
	expect(cn("text-label-lg text-accent-default", "text-caption-md")).toBe("text-accent-default text-caption-md");
});

test("cn이 디자인 시스템 토큰끼리 겹치면 나중 값을 남긴다", () => {
	expect(cn("rounded-full border shadow-sm duration-fast", "rounded-16 border-1.5 shadow-window duration-slow")).toBe(
		"rounded-16 border-1.5 shadow-window duration-slow"
	);
});
