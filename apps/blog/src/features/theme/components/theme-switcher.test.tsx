import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeSwitcher } from "./theme-switcher";

const doc = document as unknown as { startViewTransition?: unknown };

type WrapperProps = { children: ReactNode; defaultTheme?: string };

function Wrapper({ children, defaultTheme = "light" }: WrapperProps) {
	return (
		<ThemeProvider attribute="class" enableColorScheme={false} defaultTheme={defaultTheme} disableTransitionOnChange>
			{children}
		</ThemeProvider>
	);
}

function setupMatchMedia(matches = false) {
	Object.defineProperty(window, "matchMedia", {
		writable: true,
		configurable: true,
		value: vi.fn().mockImplementation((query: string) => ({
			matches,
			media: query,
			onchange: null,
			addListener: vi.fn(),
			removeListener: vi.fn(),
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			dispatchEvent: vi.fn()
		}))
	});
}

beforeEach(() => {
	localStorage.clear();
	document.documentElement.classList.remove("dark", "light");
	setupMatchMedia(false);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	delete doc.startViewTransition;
});

describe("ThemeSwitcher", () => {
	it("다크 모드를 켜면 버튼과 문서의 테마가 함께 바뀐다", async () => {
		const user = userEvent.setup();
		render(
			<Wrapper>
				<ThemeSwitcher />
			</Wrapper>
		);

		const button = await screen.findByRole("button", { name: /다크 모드로 변경/ });
		expect(button).toHaveAttribute("aria-pressed", "false");

		await user.click(button);

		const updatedButton = await screen.findByRole("button", { name: /라이트 모드로 변경/ });
		expect(updatedButton).toHaveAttribute("aria-pressed", "true");
		expect(document.documentElement.classList.contains("dark")).toBe(true);
	});

	it("다크 모드를 끄면 라이트 모드로 돌아간다", async () => {
		localStorage.setItem("theme", "dark");
		const user = userEvent.setup();
		render(
			<Wrapper defaultTheme="dark">
				<ThemeSwitcher />
			</Wrapper>
		);

		const button = await screen.findByRole("button", { name: /라이트 모드로 변경/ });
		await user.click(button);

		await screen.findByRole("button", { name: /다크 모드로 변경/ });
		expect(document.documentElement.classList.contains("dark")).toBe(false);
	});

	it("브라우저가 지원하면 테마를 바꿀 때 화면 전환 효과를 적용한다", async () => {
		const startViewTransitionSpy = vi.fn((cb: () => void) => {
			cb();
			return { finished: Promise.resolve(), ready: Promise.resolve(), updateCallbackDone: Promise.resolve() };
		});
		doc.startViewTransition = startViewTransitionSpy;

		const user = userEvent.setup();
		render(
			<Wrapper>
				<ThemeSwitcher />
			</Wrapper>
		);

		const button = await screen.findByRole("button", { name: /다크 모드로 변경/ });
		await user.click(button);

		expect(startViewTransitionSpy).toHaveBeenCalledTimes(1);
		expect(document.documentElement.classList.contains("dark")).toBe(true);
	});

	it("선택한 테마를 로컬 저장소에 기록한다", async () => {
		const user = userEvent.setup();
		render(
			<Wrapper>
				<ThemeSwitcher />
			</Wrapper>
		);

		const button = await screen.findByRole("button", { name: /다크 모드로 변경/ });
		await user.click(button);

		expect(localStorage.getItem("theme")).toBe("dark");
	});
});
