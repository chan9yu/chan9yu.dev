import type { PointerEvent, RefObject } from "react";
import { useRef } from "react";

import type { Point, Rect } from "../utils/window-geometry";
import { keepReachable } from "../utils/window-geometry";
import type { Viewport } from "./use-viewport";

type WindowDrag = {
	pointerId: number;
	offset: Point;
	position: Point;
};

type WindowDragOptions = {
	sectionRef: RefObject<HTMLElement | null>;
	rect: Rect;
	viewport: Viewport;
	isMaximized: boolean;
	onMove: (point: Point) => void;
};

export function useWindowDrag({ sectionRef, rect, viewport, isMaximized, onMove }: WindowDragOptions) {
	const dragRef = useRef<WindowDrag>(null);

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0 || isMaximized || dragRef.current !== null) {
			return;
		}

		event.currentTarget.setPointerCapture(event.pointerId);
		dragRef.current = {
			pointerId: event.pointerId,
			offset: {
				x: event.clientX - rect.x,
				y: event.clientY - rect.y
			},
			position: rect
		};
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const drag = dragRef.current;
		const section = sectionRef.current;
		if (drag?.pointerId !== event.pointerId || section === null) {
			return;
		}

		const { x, y } = keepReachable(
			{
				...rect,
				x: event.clientX - drag.offset.x,
				y: event.clientY - drag.offset.y
			},
			viewport
		);
		drag.position = { x, y };
		section.style.translate = `${x}px ${y}px`;
	};

	const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
		const drag = dragRef.current;
		if (drag?.pointerId !== event.pointerId) {
			return;
		}

		dragRef.current = null;
		if (drag.position.x !== rect.x || drag.position.y !== rect.y) {
			onMove(drag.position);
		}
	};

	return {
		handlePointerDown,
		handlePointerMove,
		handlePointerEnd
	};
}
