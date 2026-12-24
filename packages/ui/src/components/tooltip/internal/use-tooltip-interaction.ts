import { type FocusEvent, useEffect, useRef, useState } from "react";

import { TOOLTIP_CLOSE_DELAY_MS, TOOLTIP_OPEN_DELAY_MS } from "../../../constants/tooltip";

export function useTooltipInteraction() {
	const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
	const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

	const [isHovered, setIsHovered] = useState(false);
	const [isFocused, setIsFocused] = useState(false);
	const [isDismissed, setIsDismissed] = useState(false);

	const isOpen = (isHovered || isFocused) && !isDismissed;

	useEffect(() => {
		return () => {
			clearTimeout(openTimer.current);
			clearTimeout(closeTimer.current);
		};
	}, []);

	useEffect(() => {
		if (!isOpen) return;

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				setIsDismissed(true);
			}
		};

		document.addEventListener("keydown", handleEscape, true);

		return () => {
			document.removeEventListener("keydown", handleEscape, true);
		};
	}, [isOpen]);

	const handlePointerEnter = () => {
		clearTimeout(closeTimer.current);
		setIsDismissed(false);
		openTimer.current = setTimeout(() => setIsHovered(true), TOOLTIP_OPEN_DELAY_MS);
	};

	const handlePointerLeave = () => {
		clearTimeout(openTimer.current);
		clearTimeout(closeTimer.current);
		closeTimer.current = setTimeout(() => setIsHovered(false), TOOLTIP_CLOSE_DELAY_MS);
	};

	const handleFocus = (event: FocusEvent<HTMLSpanElement>) => {
		if (event.target.matches(":focus-visible")) {
			setIsDismissed(false);
			setIsFocused(true);
		}
	};

	const handleBlur = () => {
		setIsFocused(false);
	};

	return {
		isOpen,
		handlePointerEnter,
		handlePointerLeave,
		handleFocus,
		handleBlur
	};
}
