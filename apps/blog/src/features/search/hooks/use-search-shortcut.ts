"use client";

import { useEffect, useEffectEvent } from "react";

export function useSearchShortcut(callback: () => void) {
	const onShortcut = useEffectEvent(callback);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				onShortcut();
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, []);
}
