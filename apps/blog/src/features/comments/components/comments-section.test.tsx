import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CommentsSection } from "./comments-section";

type IntersectionCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

class MockIntersectionObserver {
	readonly callback: IntersectionCallback;
	constructor(callback: IntersectionCallback) {
		this.callback = callback;
	}
	observe() {
		this.callback([{ isIntersecting: true }]);
	}
	disconnect() {}
}

const giscusEnv = {
	NEXT_PUBLIC_GISCUS_REPO: "chan9yu/dev-blog",
	NEXT_PUBLIC_GISCUS_REPO_ID: "R_kgDO_test",
	NEXT_PUBLIC_GISCUS_CATEGORY: "Comments",
	NEXT_PUBLIC_GISCUS_CATEGORY_ID: "DIC_kwDO_test"
};

beforeEach(() => {
	vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
});

describe("CommentsSection", () => {
	it("비공개 글에는 댓글 영역을 표시하지 않는다", () => {
		for (const [key, value] of Object.entries(giscusEnv)) vi.stubEnv(key, value);
		const { container } = render(<CommentsSection slug="private-post" isPrivate />);
		expect(container.firstChild).toBeNull();
	});

	it("환경 변수가 빠지면 댓글 설정 방법을 안내한다", () => {
		render(<CommentsSection slug="react-19-use" />);
		expect(screen.getByRole("heading", { name: "댓글" })).toBeInTheDocument();
		expect(screen.getByText(/Giscus 환경변수.*설정/)).toBeInTheDocument();
	});

	it("댓글 영역에 다가가면 글 주소에 맞춰 Giscus를 불러온다", () => {
		for (const [key, value] of Object.entries(giscusEnv)) vi.stubEnv(key, value);
		const { container } = render(<CommentsSection slug="react-19-use" />);

		const script = container.querySelector<HTMLScriptElement>('script[src="https://giscus.app/client.js"]');
		expect(script).not.toBeNull();
		expect(script?.dataset.repo).toBe(giscusEnv.NEXT_PUBLIC_GISCUS_REPO);
		expect(script?.dataset.repoId).toBe(giscusEnv.NEXT_PUBLIC_GISCUS_REPO_ID);
		expect(script?.dataset.category).toBe(giscusEnv.NEXT_PUBLIC_GISCUS_CATEGORY);
		expect(script?.dataset.categoryId).toBe(giscusEnv.NEXT_PUBLIC_GISCUS_CATEGORY_ID);
		expect(script?.dataset.term).toBe("posts/react-19-use");
		expect(script?.dataset.mapping).toBe("specific");
		expect(script?.crossOrigin).toBe("anonymous");
		expect(script?.async).toBe(true);
	});

	it("댓글 영역이 사라지면 Giscus 스크립트도 제거한다", () => {
		for (const [key, value] of Object.entries(giscusEnv)) vi.stubEnv(key, value);
		const { container, unmount } = render(<CommentsSection slug="react-19-use" />);

		expect(container.querySelector('script[src*="giscus.app"]')).not.toBeNull();
		unmount();
		expect(document.querySelector('script[src*="giscus.app"]')).toBeNull();
	});
});
