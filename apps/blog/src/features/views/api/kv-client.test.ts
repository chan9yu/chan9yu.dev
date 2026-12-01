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
	it("저장된 조회수를 읽고 처음 보는 글은 0을 반환한다", async () => {
		seedMockView("react-19-use", 42);

		await expect(fetchPostViewsOrNull("react-19-use")).resolves.toBe(42);
		await expect(fetchPostViewsOrNull("never-seen")).resolves.toBe(0);
	});

	it("서버 오류가 나면 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ error: "internal" }, { status: 500 })));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
	});

	it("네트워크 오류가 나면 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.error()));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
	});

	it("응답에 조회수가 없으면 null을 반환한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ wrong: "payload" })));
		await expect(fetchPostViewsOrNull("any")).resolves.toBeNull();
	});
});

describe("incrementPostViews", () => {
	it("잘못된 slug로 조회수 증가에 실패해도 예외를 전파하지 않는다", async () => {
		await expect(incrementPostViews("invalid slug with space")).resolves.toBeUndefined();
	});

	it("네트워크 오류가 나도 조회수 증가 요청에서 예외가 전파되지 않는다", async () => {
		server.use(http.post("/api/views", () => HttpResponse.error()));
		await expect(incrementPostViews("any")).resolves.toBeUndefined();
	});
});
