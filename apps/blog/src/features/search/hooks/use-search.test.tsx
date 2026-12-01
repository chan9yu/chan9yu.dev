import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SearchPost } from "../types/search-post";
import { useSearch } from "./use-search";

const posts: SearchPost[] = [
	{
		date: "2026-01-01",
		slug: "react-19-features",
		title: "React 19 새로운 기능 정리",
		description: "useOptimistic, useActionState 등을 훑어본다",
		tags: ["react", "hooks"]
	},
	{
		date: "2026-01-01",
		slug: "typescript-strict-mode",
		title: "TypeScript strict mode 전환 가이드",
		description: "any를 제거하고 타입 안전성을 확보하는 법",
		tags: ["typescript", "tsconfig"]
	},
	{
		date: "2026-01-01",
		slug: "nextjs-16-app-router",
		title: "Next.js 16 App Router 심층 분석",
		description: "React 19 서버 컴포넌트와의 통합",
		tags: ["nextjs", "react"]
	},
	{
		date: "2026-01-01",
		slug: "tailwind-tokens",
		title: "Tailwind 4 Semantic 토큰 설계",
		description: "디자인 시스템과 CSS 변수 연결",
		tags: ["tailwind", "css"]
	}
];

describe("useSearch", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("공백만 입력하면 검색 결과가 없다", () => {
		const { result } = renderHook(() => useSearch({ posts }));

		act(() => {
			result.current.setQuery("   ");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});

		expect(result.current.results).toEqual([]);
	});

	it("입력 후 200ms가 지나면 검색 결과가 바뀐다", () => {
		const { result } = renderHook(() => useSearch({ posts }));

		act(() => {
			result.current.setQuery("react");
		});
		expect(result.current.results).toEqual([]);

		act(() => {
			vi.advanceTimersByTime(199);
		});
		expect(result.current.results).toEqual([]);

		act(() => {
			vi.advanceTimersByTime(1);
		});
		expect(result.current.results.length).toBeGreaterThan(0);
	});

	it("태그에만 검색어가 있는 글도 찾는다", () => {
		const { result } = renderHook(() => useSearch({ posts }));

		act(() => {
			result.current.setQuery("tsconfig");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});

		expect(result.current.results.map(({ item }) => item.slug)).toContain("typescript-strict-mode");
	});

	it("limit 옵션으로 최대 결과 개수를 제한한다 (기본 10, 지정하면 그 값)", () => {
		const manyPosts: SearchPost[] = Array.from({ length: 15 }, (_, i) => ({
			date: "2026-01-01",
			slug: `react-post-${i}`,
			title: `React 관련 포스트 ${i}`,
			description: "리액트 개념 설명",
			tags: ["react"]
		}));

		const { result } = renderHook(() => useSearch({ posts: manyPosts }));

		act(() => {
			result.current.setQuery("react");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});

		expect(result.current.results).toHaveLength(10);

		const { result: limited } = renderHook(() => useSearch({ posts: manyPosts, limit: 3 }));

		act(() => {
			limited.current.setQuery("react");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});

		expect(limited.current.results).toHaveLength(3);
	});

	it("연달아 입력하면 마지막 검색어로만 검색한다", () => {
		const { result } = renderHook(() => useSearch({ posts }));

		act(() => {
			result.current.setQuery("typescript");
		});
		act(() => {
			vi.advanceTimersByTime(100);
		});
		act(() => {
			result.current.setQuery("react");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});

		const first = result.current.results[0];
		expect(first).toBeDefined();
		expect(first?.item.title.toLowerCase()).toContain("react");
	});

	it("입력을 지우면 검색 결과도 바로 사라진다", () => {
		const { result } = renderHook(() => useSearch({ posts }));

		act(() => {
			result.current.setQuery("react");
		});
		act(() => {
			vi.advanceTimersByTime(200);
		});
		expect(result.current.results.length).toBeGreaterThan(0);

		act(() => {
			result.current.setQuery("");
		});
		expect(result.current.results).toEqual([]);
	});
});
