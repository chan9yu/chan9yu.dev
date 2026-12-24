import type { Viewport } from "../hooks/use-viewport";

export type Rgb = readonly [number, number, number];

export type WallpaperPalette = {
	cell: Rgb;
	lit: Rgb;
	grass: readonly [Rgb, Rgb, Rgb, Rgb];
};

type Grid = {
	columns: number;
	rows: number;
	pitchX: number;
	pitchY: number;
	litIndex: number;
};

const CELL_PITCH = 40;
const CELL_GAP = 4;
const CELL_RADIUS = 7;
const GRID_TOP = 49;
const LIT_COLUMN_FROM_RIGHT = 4;
const LIT_ROW_FROM_BOTTOM = 5;
const LEVEL_DISTANCES = [3.7, 2.5, 1.5, 0.5] as const;
const GRASS_REACH = Math.floor(LEVEL_DISTANCES[0]);
const ENTER_MS = 120;
const LEAVE_MS = 600;
const INTRO_SPREAD_MS = 240;
const INTRO_RISE_MS = 120;
const INTRO_FALL_MS = 240;
const INTRO_TOTAL_MS = INTRO_SPREAD_MS + INTRO_RISE_MS + INTRO_FALL_MS;

function createGrid(viewport: Viewport) {
	const gridHeight = viewport.height - GRID_TOP + CELL_GAP / 2;
	const columns = Math.round(viewport.width / CELL_PITCH);
	const rows = Math.round(gridHeight / CELL_PITCH);

	return {
		columns,
		rows,
		pitchX: viewport.width / columns,
		pitchY: gridHeight / rows,
		litIndex: (rows - LIT_ROW_FROM_BOTTOM) * columns + (columns - LIT_COLUMN_FROM_RIGHT)
	};
}

function getHoverLevel(distance: number) {
	return LEVEL_DISTANCES.findLastIndex((limit) => distance < limit) + 1;
}

function easeOut(progress: number) {
	return 1 - (1 - progress) ** 3;
}

function mixColors(from: Rgb, to: Rgb, amount: number): Rgb {
	return [
		from[0] + (to[0] - from[0]) * amount,
		from[1] + (to[1] - from[1]) * amount,
		from[2] + (to[2] - from[2]) * amount
	];
}

function getIntroIntensity(elapsed: number) {
	if (elapsed <= 0 || elapsed >= INTRO_RISE_MS + INTRO_FALL_MS) {
		return 0;
	}

	return elapsed < INTRO_RISE_MS ? elapsed / INTRO_RISE_MS : 1 - (elapsed - INTRO_RISE_MS) / INTRO_FALL_MS;
}

function getContext2d(canvas: HTMLCanvasElement) {
	const context = canvas.getContext("2d");
	if (context === null) {
		throw new Error("바탕화면 canvas에서 2d 컨텍스트를 얻지 못했다");
	}

	return context;
}

function getGrassColor(palette: WallpaperPalette, base: Rgb, step: number) {
	const color = step === 0 ? base : palette.grass[step - 1];
	if (color === undefined) {
		throw new Error(`바탕화면 칸 단계 ${step}은 0에서 4 사이여야 한다`);
	}

	return color;
}

type Cell = {
	x: number;
	y: number;
	isLit: boolean;
	introDelay: number;
	from: number;
	to: number;
	startedAt: number;
	duration: number;
};

function createCells(grid: Grid) {
	const litColumn = grid.litIndex % grid.columns;
	const litRow = Math.floor(grid.litIndex / grid.columns);
	const farthest = Math.hypot(Math.max(litColumn, grid.columns - litColumn), Math.max(litRow, grid.rows - litRow));

	return Array.from(Array(grid.columns * grid.rows).keys(), (index): Cell => {
		const column = index % grid.columns;
		const row = Math.floor(index / grid.columns);

		return {
			x: column * grid.pitchX + CELL_GAP / 2,
			y: GRID_TOP + row * grid.pitchY,
			isLit: index === grid.litIndex,
			introDelay: (Math.hypot(column - litColumn, row - litRow) / farthest) * INTRO_SPREAD_MS,
			from: 0,
			to: 0,
			startedAt: Number.NEGATIVE_INFINITY,
			duration: 1
		};
	});
}

function getCellLevel(cell: Cell, now: number) {
	const progress = (now - cell.startedAt) / cell.duration;
	if (progress >= 1) {
		return cell.to;
	}

	return cell.from + (cell.to - cell.from) * easeOut(progress);
}

type WallpaperSetup = {
	viewport: Viewport;
	pixelRatio: number;
	palette: WallpaperPalette;
};

export class WallpaperService {
	private readonly canvas: HTMLCanvasElement;
	private readonly context: CanvasRenderingContext2D;
	private readonly animatingCells = new Set<Cell>();
	private setup: WallpaperSetup;
	private grid: Grid;
	private cells: Cell[];
	private shouldRedrawAll = true;
	private introStartedAt = Number.NEGATIVE_INFINITY;
	private hoveredCellIndex: number | null = null;
	private animationFrameId: number | null = null;

	public constructor(canvas: HTMLCanvasElement, setup: WallpaperSetup) {
		this.canvas = canvas;
		this.context = getContext2d(canvas);
		this.setup = setup;
		this.grid = createGrid(setup.viewport);
		this.cells = createCells(this.grid);
		this.scaleCanvas();
		this.requestDraw();
	}

	public update(next: WallpaperSetup) {
		const isResized = next.viewport !== this.setup.viewport || next.pixelRatio !== this.setup.pixelRatio;
		this.setup = next;

		if (isResized) {
			this.grid = createGrid(next.viewport);
			this.cells = createCells(this.grid);
			this.animatingCells.clear();
			this.hoveredCellIndex = null;
			this.scaleCanvas();
		}

		this.shouldRedrawAll = true;
		this.requestDraw();
	}

	public pointTo(x: number, y: number) {
		const { grid } = this;
		const column = Math.floor(x / grid.pitchX);
		const row = Math.floor((y - GRID_TOP + CELL_GAP / 2) / grid.pitchY);
		const isOnGrid = row >= 0 && row < grid.rows && column >= 0 && column < grid.columns;
		const center = isOnGrid ? row * grid.columns + column : null;
		if (center !== this.hoveredCellIndex) {
			this.updateHoveredCell(center);
		}
	}

	public clearPointer() {
		if (this.hoveredCellIndex !== null) {
			this.updateHoveredCell(null);
		}
	}

	public playIntro() {
		this.introStartedAt = performance.now();
		this.shouldRedrawAll = true;
		this.requestDraw();
	}

	public stop() {
		if (this.animationFrameId !== null) {
			cancelAnimationFrame(this.animationFrameId);
			this.animationFrameId = null;
		}
	}

	private scaleCanvas() {
		const { viewport, pixelRatio } = this.setup;

		this.canvas.width = viewport.width * pixelRatio;
		this.canvas.height = viewport.height * pixelRatio;
		this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
	}

	private requestDraw() {
		this.animationFrameId ??= requestAnimationFrame(this.drawFrame);
	}

	private updateHoveredCell(center: number | null) {
		const now = performance.now();
		if (this.hoveredCellIndex !== null) {
			this.retargetAround(this.hoveredCellIndex, center, now);
		}
		if (center !== null) {
			this.retargetAround(center, center, now);
		}

		this.hoveredCellIndex = center;
		this.requestDraw();
	}

	private retargetAround(anchor: number, center: number | null, now: number) {
		const { grid, cells } = this;
		const anchorColumn = anchor % grid.columns;
		const anchorRow = Math.floor(anchor / grid.columns);
		const centerColumn = center === null ? 0 : center % grid.columns;
		const centerRow = center === null ? 0 : Math.floor(center / grid.columns);

		const lastColumn = Math.min(grid.columns - 1, anchorColumn + GRASS_REACH);
		const lastRow = Math.min(grid.rows - 1, anchorRow + GRASS_REACH);
		for (let row = Math.max(0, anchorRow - GRASS_REACH); row <= lastRow; row++) {
			for (let column = Math.max(0, anchorColumn - GRASS_REACH); column <= lastColumn; column++) {
				const cell = cells[row * grid.columns + column];
				if (cell === undefined) {
					throw new Error(`바탕화면 ${row}행 ${column}열에 칸이 없다`);
				}
				const target = center === null ? 0 : getHoverLevel(Math.hypot(column - centerColumn, row - centerRow));
				this.setTargetLevel(cell, target, now);
			}
		}
	}

	private setTargetLevel(cell: Cell, target: number, now: number) {
		if (target === cell.to) {
			return;
		}

		cell.from = getCellLevel(cell, now);
		cell.to = target;
		cell.startedAt = now;
		cell.duration = target > cell.from ? ENTER_MS : LEAVE_MS;
		this.animatingCells.add(cell);
	}

	private getCellColor(cell: Cell, now: number) {
		const { palette } = this.setup;
		const resting = cell.isLit ? palette.lit : palette.cell;
		const intro = getIntroIntensity(now - this.introStartedAt - cell.introDelay);
		const base = intro > 0 ? mixColors(resting, palette.lit, intro) : resting;
		const level = getCellLevel(cell, now);
		if (level <= 0) {
			return base;
		}

		const lower = Math.min(Math.floor(level), palette.grass.length - 1);
		return mixColors(getGrassColor(palette, base, lower), getGrassColor(palette, base, lower + 1), level - lower);
	}

	private readonly drawFrame = (now: number) => {
		const { context, grid, animatingCells } = this;
		const { viewport } = this.setup;

		if (this.shouldRedrawAll) {
			context.clearRect(0, 0, viewport.width, viewport.height);
		}
		for (const cell of this.shouldRedrawAll ? this.cells : animatingCells) {
			if (!this.shouldRedrawAll) {
				context.clearRect(cell.x - CELL_GAP / 2, cell.y - CELL_GAP / 2, grid.pitchX, grid.pitchY);
			}
			const [red, green, blue] = this.getCellColor(cell, now);
			context.fillStyle = `rgb(${red} ${green} ${blue})`;
			context.beginPath();
			context.roundRect(cell.x, cell.y, grid.pitchX - CELL_GAP, grid.pitchY - CELL_GAP, CELL_RADIUS);
			context.fill();
			if (now >= cell.startedAt + cell.duration) {
				animatingCells.delete(cell);
			}
		}

		this.shouldRedrawAll = now < this.introStartedAt + INTRO_TOTAL_MS;
		this.animationFrameId =
			this.shouldRedrawAll || animatingCells.size > 0 ? requestAnimationFrame(this.drawFrame) : null;
	};
}
