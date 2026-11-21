import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { useColorScheme } from "./use-color-scheme";

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	localStorage.removeItem("theme");
	document.documentElement.classList.remove("dark");
});

test("같은 화면 모드를 여러 곳에서 구독해도 다른 탭의 변경은 한 번만 적용한다", async () => {
	const systemDarkQuery = Object.assign(new EventTarget(), { matches: false });
	vi.stubGlobal("matchMedia", () => systemDarkQuery);
	const first = renderHook(useColorScheme);
	const second = renderHook(useColorScheme);
	const appendSpy = vi.spyOn(document.head, "append");

	localStorage.setItem("theme", "dark");
	await act(async () => {
		window.dispatchEvent(new StorageEvent("storage", { key: "theme" }));
	});

	expect(first.result.current.colorScheme).toBe("dark");
	expect(second.result.current.colorScheme).toBe("dark");
	expect(appendSpy).toHaveBeenCalledTimes(1);
});
