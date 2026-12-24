import { fireEvent, renderHook, waitFor } from "@testing-library/react";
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
	fireEvent(window, new StorageEvent("storage", { key: "theme", storageArea: localStorage }));
	await waitFor(() => expect(first.result.current.colorScheme).toBe("dark"));
	expect(second.result.current.colorScheme).toBe("dark");
	expect(appendSpy).toHaveBeenCalledTimes(1);
});

test("다른 탭에서 로컬 저장소를 비우면 시스템 모드로 돌아가고 세션 저장소 변경은 무시한다", async () => {
	const query = Object.assign(new EventTarget(), { matches: true });
	vi.stubGlobal("matchMedia", () => query);
	const { result } = renderHook(useColorScheme);
	fireEvent(window, new StorageEvent("storage", { key: null, storageArea: sessionStorage }));
	expect(document.documentElement).not.toHaveClass("dark");
	fireEvent(window, new StorageEvent("storage", { key: null, storageArea: localStorage }));
	await waitFor(() => expect(result.current.colorScheme).toBe("dark"));
});
