import type { KeyboardEvent, MouseEvent } from "react";
import { useRef } from "react";

import { getControlCenter } from "../utils/desktop-elements";
import type { Point } from "../utils/window-geometry";

export function useLaunchPoint() {
	const launchPointRef = useRef<Point>(null);

	const consumeLaunchPoint = () => {
		const point = launchPointRef.current;
		launchPointRef.current = null;

		return point;
	};

	const handleClickCapture = (event: MouseEvent) => {
		launchPointRef.current = event.detail > 0 ? { x: event.clientX, y: event.clientY } : getControlCenter(event.target);
	};

	const handleKeyDownCapture = (event: KeyboardEvent) => {
		if (event.key !== "Tab") {
			launchPointRef.current = null;
		}
	};

	return {
		consumeLaunchPoint,
		handleClickCapture,
		handleKeyDownCapture
	};
}
