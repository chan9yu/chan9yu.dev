import { PIXEL_ART } from "../content/pixel-art";

export const PIXEL_STEP_MS = 80;

const REVEAL_STEPS = 16;
const BLINK_STEPS = 18;
const STEPS_PER_BLINK = 3;

export const PIXEL_LAST_STEP = REVEAL_STEPS + BLINK_STEPS;

type PixelCell = {
	key: string;
	revealAt: number | null;
};

function getRevealOrder(row: number, column: number) {
	return column * 3 + ((row * 7 + column * 13) % 5);
}

function createCells(): readonly PixelCell[] {
	const cells = PIXEL_ART.flatMap((line, row) =>
		Array.from(line, (mark, column) => ({ row, column, isLit: mark === "#" }))
	);
	const litCells = cells
		.filter((cell) => cell.isLit)
		.toSorted((a, b) => getRevealOrder(a.row, a.column) - getRevealOrder(b.row, b.column));

	return cells.map((cell) => {
		const rank = litCells.indexOf(cell);

		return {
			key: `${cell.row}-${cell.column}`,
			revealAt: rank === -1 ? null : Math.floor((rank * REVEAL_STEPS) / litCells.length)
		};
	});
}

export const PIXEL_CELLS = createCells();

export function isPixelLit(cell: PixelCell, step: number) {
	return cell.revealAt !== null && cell.revealAt < step;
}

export function isPixelCursorShown(step: number) {
	if (step < REVEAL_STEPS) {
		return false;
	}

	return step === PIXEL_LAST_STEP || Math.floor((step - REVEAL_STEPS) / STEPS_PER_BLINK) % 2 === 0;
}
