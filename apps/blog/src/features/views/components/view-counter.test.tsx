import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw/http";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { resetMockViews, seedMockView } from "@/shared/test/msw/handlers";
import { server } from "@/shared/test/msw/server";

import { ViewCounter } from "./view-counter";

beforeEach(() => {
	vi.spyOn(console, "warn").mockImplementation(() => {});
	sessionStorage.clear();
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	resetMockViews();
});

describe("ViewCounter", () => {
	it("로딩 표시를 보인 뒤 응답이 오면 걷는다", async () => {
		render(<ViewCounter slug="react-19-use" />);
		expect(screen.getByText("조회수 불러오는 중")).toBeInTheDocument();

		await waitFor(() => {
			expect(screen.queryByText("조회수 불러오는 중")).not.toBeInTheDocument();
		});
	});

	it("조회수를 한 번 올리고 천 단위로 쉼표를 찍는다", async () => {
		seedMockView("react-19-use", 1233);
		render(<ViewCounter slug="react-19-use" />);

		expect(await screen.findByText(/조회 1,234/)).toBeInTheDocument();
	});

	it("같은 세션에서는 글마다 조회수를 한 번만 올린다", async () => {
		seedMockView("dedup-post", 10);
		seedMockView("other-post", 20);

		const { unmount } = render(<ViewCounter slug="dedup-post" />);
		expect(await screen.findByText(/조회 11/)).toBeInTheDocument();
		unmount();

		render(<ViewCounter slug="dedup-post" />);
		expect(await screen.findByText(/조회 11/)).toBeInTheDocument();
		cleanup();

		render(<ViewCounter slug="other-post" />);
		expect(await screen.findByText(/조회 21/)).toBeInTheDocument();
	});

	it("GET 500 실패 시 숫자 대신 대시 표시", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ error: "boom" }, { status: 500 })));

		render(<ViewCounter slug="broken" />);
		expect(await screen.findByText("조회수를 불러오지 못했습니다")).toBeInTheDocument();
		expect(screen.getByText("조회 –")).toBeInTheDocument();
	});

	it("조회수가 0이면 0을 표시한다", async () => {
		server.use(http.get("/api/views", () => HttpResponse.json({ views: 0 })));

		render(<ViewCounter slug="zero-views" />);
		expect(await screen.findByText(/조회 0/)).toBeInTheDocument();
		expect(screen.queryByText("조회수를 불러오지 못했습니다")).not.toBeInTheDocument();
	});
});
