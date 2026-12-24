import { type GameKey, GameService } from "./game-service";

const COLUMNS = 20;
const ROWS = 12;
const TICK_MS = 160;
const MAX_QUEUED_TURNS = 2;
const INITIAL_FOOD_DISTANCE = 4;

export const SNAKE_CELLS = Array.from(Array(COLUMNS * ROWS).keys());

const OFFSET = {
	up: -COLUMNS,
	down: COLUMNS,
	left: -1,
	right: 1
} as const;

export type Direction = keyof typeof OFFSET;

const KEY_DIRECTIONS: Readonly<Record<string, Direction>> = {
	ArrowUp: "up",
	ArrowDown: "down",
	ArrowLeft: "left",
	ArrowRight: "right",
	KeyW: "up",
	KeyS: "down",
	KeyA: "left",
	KeyD: "right",
	w: "up",
	s: "down",
	a: "left",
	d: "right"
};

type SnakeStatus = "ready" | "running" | "paused" | "over";

type SnakeSnapshot = {
	body: readonly [number, ...number[]];
	food: number | undefined;
	status: SnakeStatus;
	score: number;
	best: number;
};

function createSnapshot(best: number): SnakeSnapshot {
	const head = Math.floor(ROWS / 2) * COLUMNS + Math.floor(COLUMNS / 2);

	return {
		body: [head, head - 1, head - 2],
		food: head + INITIAL_FOOD_DISTANCE,
		status: "ready",
		score: 0,
		best
	};
}

function hitsWall(head: number, next: number, direction: Direction) {
	const isOutsideBoard = next < 0 || next >= SNAKE_CELLS.length;
	const hasCrossedRowEdge =
		(direction === "left" && head % COLUMNS === 0) || (direction === "right" && head % COLUMNS === COLUMNS - 1);

	return isOutsideBoard || hasCrossedRowEdge;
}

export class SnakeGameService extends GameService<SnakeSnapshot> {
	private direction: Direction = "right";
	private turns: Direction[] = [];
	private timer: number | undefined;

	public constructor(onExit: (best: number) => void) {
		super(createSnapshot(0), onExit);
	}

	public connect() {
		const handleVisibilityChange = () => {
			if (document.hidden && this.snapshot.status === "running") {
				this.setStatus("paused");
			}
		};

		document.addEventListener("visibilitychange", handleVisibilityChange);

		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			this.stop();
		};
	}

	public turn(direction: Direction) {
		const { status } = this.snapshot;
		const last = this.turns.at(-1) ?? this.direction;
		const isBlocked = status === "over" || status === "paused" || this.turns.length >= MAX_QUEUED_TURNS;
		const isReverse = OFFSET[last] === -OFFSET[direction];
		if (isBlocked || isReverse) {
			return;
		}

		if (last !== direction) {
			this.turns.push(direction);
		}

		if (status === "ready") {
			this.setStatus("running");
		}
	}

	public toggle() {
		if (this.snapshot.status === "over") {
			this.reset();
		}

		this.setStatus(this.snapshot.status === "running" ? "paused" : "running");
	}

	protected handlePlayKey({ key, code, repeat }: GameKey) {
		const direction = KEY_DIRECTIONS[code] ?? KEY_DIRECTIONS[key];
		const isToggle = key === " " || (key === "Enter" && this.snapshot.status === "over");
		if (direction === undefined && !isToggle) {
			return false;
		}

		if (repeat) {
			return true;
		}

		if (direction === undefined) {
			this.toggle();
		} else {
			this.turn(direction);
		}

		return true;
	}

	protected stop() {
		window.clearInterval(this.timer);
		this.timer = undefined;
	}

	private reset() {
		this.update(createSnapshot(this.snapshot.best));
		this.direction = "right";
		this.turns = [];
	}

	private setStatus(status: SnakeStatus) {
		this.update({ status });

		if (status === "running") {
			this.timer ??= window.setInterval(this.tick, TICK_MS);
		} else {
			this.stop();
		}
	}

	private readonly tick = () => {
		const direction = this.turns.shift() ?? this.direction;
		const { body, food } = this.snapshot;
		const [head] = body;
		const next = head + OFFSET[direction];
		const isEating = next === food;
		const tail = isEating ? body : body.slice(0, -1);

		this.direction = direction;

		if (hitsWall(head, next, direction) || tail.includes(next)) {
			this.setStatus("over");
			return;
		}

		if (isEating) {
			this.eat([next, ...tail]);
		} else {
			this.update({ body: [next, ...tail] });
		}
	};

	private eat(body: SnakeSnapshot["body"]) {
		const occupied = new Set(body);
		const empty = SNAKE_CELLS.filter((cell) => !occupied.has(cell));
		const score = this.snapshot.score + 1;

		this.update({
			body,
			food: empty[Math.floor(Math.random() * empty.length)],
			score,
			best: Math.max(score, this.snapshot.best)
		});

		if (empty.length === 0) {
			this.setStatus("over");
		}
	}
}
