import { useState } from "react";

const STORAGE_KEY = "portfolio-dock-pinned";

export function useDockPinned() {
	const [isPinned, setIsPinned] = useState(() => localStorage.getItem(STORAGE_KEY) !== "false");

	function togglePinned() {
		const shouldPin = !isPinned;
		localStorage.setItem(STORAGE_KEY, String(shouldPin));
		setIsPinned(shouldPin);
	}

	return {
		isPinned,
		togglePinned
	};
}
