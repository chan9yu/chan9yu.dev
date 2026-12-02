import { http, HttpResponse } from "msw/http";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { seedMockView } from "@/shared/test/msw/handlers";
import { server } from "@/shared/test/msw/server";

import { fetchPostViewsOrNull, incrementPostViews } from "./kv-client";

beforeEach(() => {
	vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
	vi.restoreAllMocks();
});

describe("fetchPostViewsOrNull", () => {
	it("저장된 조회수를 읽고 처음 보는 글은 0을 반환하며 경고를 남기지 않는다", async () => {
		seedMockView("react-19-use", 42);

		await expect(fetchPostViewsOrNull("react-19-use")).resolves.toBe(42);
		await expect(fetchPostViewsOrNull("never-seen")).resolves.toBe(0);
		expect(console.warn).not.toHaveBeenCalled();
	});

	it("서버 오류가 나면 경고를 남기고 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ error: "internal" }, { status: 500 })));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
		expect(console.warn).toHaveBeenCalled();
	});

	it("네트워크 오류가 나면 경고를 남기고 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.error()));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
		expect(console.warn).toHaveBeenCalled();
	});

	it("응답에 조회수가 없으면 경고를 남기고 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ wrong: "payload" })));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
		expect(console.warn).toHaveBeenCalled();
	});
});

describe("incrementPostViews", () => {
	it("잘못된 slug로 조회수 증가에 실패하면 경고만 남기고 예외를 전파하지 않는다", async () => {
		await expect(incrementPostViews("invalid slug with space")).resolves.toBeUndefined();
		expect(console.warn).toHaveBeenCalled();
	});

	it("네트워크 오류가 나면 조회수 증가 요청이 경고만 남기고 예외를 전파하지 않는다", async () => {
		server.use(http.post("/api/views", () => HttpResponse.error()));
		await expect(incrementPostViews("any")).resolves.toBeUndefined();
		expect(console.warn).toHaveBeenCalled();
	});
});
