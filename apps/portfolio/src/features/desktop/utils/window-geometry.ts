import type { WindowPresentation } from "../../../shared/types/app";
import type { Viewport } from "../hooks/use-viewport";

export type Point = {
	x: number;
	y: number;
};

export type Rect = Point & {
	width: number;
	height: number;
};

const DESIGN_VIEWPORT: Viewport = { width: 1440, height: 810 };

const MENU_BAR_HEIGHT = 44;
const WORK_AREA_TOP = 48;
const EDGE_GAP = 8;
const DOCK_HEIGHT = 83;
const DOCK_BOTTOM_GAP = 12;
const CASCADE_STEP = 24;
const MAX_CASCADE_STEPS = 10;
const MIN_VISIBLE_SIZE = 80;
const TITLE_BAR_HEIGHT = 48;

function clamp(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

export function getWorkArea(viewport: Viewport, isDockPinned: boolean) {
	const bottomReserve = isDockPinned ? DOCK_HEIGHT + DOCK_BOTTOM_GAP + EDGE_GAP : EDGE_GAP;

	return {
		x: EDGE_GAP,
		y: WORK_AREA_TOP,
		width: viewport.width - EDGE_GAP * 2,
		height: viewport.height - WORK_AREA_TOP - bottomReserve
	};
}

function placeInside(rect: Rect, area: Rect) {
	return {
		...rect,
		x: clamp(rect.x, area.x, area.x + area.width - rect.width),
		y: clamp(rect.y, area.y, area.y + area.height - rect.height)
	};
}

export function createWindowRect(
	placement: WindowPresentation,
	area: Rect,
	viewport: Viewport,
	takenRects: readonly Rect[]
) {
	const width = Math.min(placement.width, area.width);
	const height = Math.min(placement.height, area.height);
	const designX = placement.x + (viewport.width - DESIGN_VIEWPORT.width) / 2;
	const designY = placement.y + (viewport.height - DESIGN_VIEWPORT.height) / 2;

	let rect = placeInside({ x: designX, y: designY, width, height }, area);
	for (let step = 1; step <= MAX_CASCADE_STEPS; step++) {
		const isTaken = takenRects.some((taken) => taken.x === rect.x && taken.y === rect.y);
		if (!isTaken) {
			break;
		}

		const offset = CASCADE_STEP * step;
		rect = placeInside({ x: designX + offset, y: designY + offset, width, height }, area);
	}

	return rect;
}

export function keepReachable(rect: Rect, viewport: Viewport) {
	return {
		...rect,
		x: clamp(rect.x, MIN_VISIBLE_SIZE - rect.width, viewport.width - MIN_VISIBLE_SIZE),
		y: clamp(rect.y, MENU_BAR_HEIGHT, viewport.height - TITLE_BAR_HEIGHT)
	};
}

export function getVisibleRect(rect: Rect, isMaximized: boolean, workArea: Rect, viewport: Viewport) {
	if (isMaximized) {
		return workArea;
	}

	const width = Math.min(rect.width, workArea.width);
	const height = Math.min(rect.height, workArea.height);

	return keepReachable({ ...rect, width, height }, viewport);
}
