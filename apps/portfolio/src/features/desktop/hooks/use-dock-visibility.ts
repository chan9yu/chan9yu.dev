import { useEffect, useRef, useState } from "react";

import { HIDE_DELAY_MS } from "../constants/dock";

export function useDockVisibility(isPinned: boolean, onTogglePinned: () => void) {
	const [isRevealed, setIsRevealed] = useState(false);
	const hideTimerRef = useRef<number>(null);
	const isPointerOverDockRef = useRef(false);
	const isShown = isPinned || isRevealed;

	useEffect(() => {
		return () => {
			cancelScheduledHide();
		};
	}, []);

	function cancelScheduledHide() {
		if (hideTimerRef.current !== null) {
			window.clearTimeout(hideTimerRef.current);
			hideTimerRef.current = null;
		}
	}

	const handleReveal = () => {
		cancelScheduledHide();
		setIsRevealed(true);
	};

	const handleScheduleHide = () => {
		cancelScheduledHide();
		hideTimerRef.current = window.setTimeout(() => setIsRevealed(false), HIDE_DELAY_MS);
	};

	const handleDockPointerEnter = () => {
		isPointerOverDockRef.current = true;
		if (!isPinned) {
			handleReveal();
		}
	};

	const handleDockPointerLeave = () => {
		isPointerOverDockRef.current = false;
		if (!isPinned) {
			handleScheduleHide();
		}
	};

	const handleTogglePinned = () => {
		setIsRevealed(isPointerOverDockRef.current);
		onTogglePinned();
	};

	return {
		isShown,
		handleReveal,
		handleScheduleHide,
		handleDockPointerEnter,
		handleDockPointerLeave,
		handleTogglePinned
	};
}
