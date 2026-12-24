import { type GameKey, GameService } from "./game-service";
import { JUMP_BOARD, JUMP_CURSOR, JumpCanvas, type JumpScene } from "./jump-canvas";

const OBSTACLES = [
	{ label: "{}", width: 30, height: 32, gap: 0 },
	{ label: ";", width: 20, height: 42, gap: 80 },
	{ label: "</>", width: 40, height: 28, gap: 24 }
];

const INITIAL_SPEED = 240;
const MAX_SPEED = 480;
const ACCELERATION = 8;
const GRAVITY = 1350;
const JUMP_SPEED = 450;
const STEP_SECONDS = 1 / 120;
const JUMP_KEYS = new Set([" ", "ArrowUp", "w", "KeyW"]);

const INITIAL_PHYSICS = {
	height: 0,
	velocity: 0,
	speed: INITIAL_SPEED,
	distance: 0,
	obstacleX: 136,
	obstacleIndex: 0,
	score: 0,
	isOver: false
};

type JumpPhysics = typeof INITIAL_PHYSICS;

type JumpSnapshot = {
	phase: "ready" | "running" | "over";
	score: number;
	best: number;
};

function getObstacle(index: number) {
	const obstacle = OBSTACLES[index % OBSTACLES.length];
	if (obstacle === undefined) {
		throw new Error(`장애물 ${index}번을 찾을 수 없습니다.`);
	}

	return obstacle;
}

function advance(state: JumpPhysics, seconds: number): JumpPhysics {
	const speed = Math.min(MAX_SPEED, state.speed + ACCELERATION * seconds);
	const movement = ((state.speed + speed) / 2) * seconds;
	const velocity = state.velocity - GRAVITY * seconds;
	const height = Math.max(0, state.height + ((state.velocity + velocity) / 2) * seconds);
	const obstacle = getObstacle(state.obstacleIndex);
	const left = state.obstacleX - movement;
	const right = left + obstacle.width;
	const cursorRight = JUMP_CURSOR.x + JUMP_CURSOR.width;
	const isOverlappingCursor = left < cursorRight && right > JUMP_CURSOR.x;
	const hasPassed = right <= JUMP_CURSOR.x && state.obstacleX + obstacle.width > JUMP_CURSOR.x;
	const isOffBoard = right <= 0;

	return {
		height,
		velocity: height === 0 ? 0 : velocity,
		speed,
		distance: state.distance + movement,
		obstacleX: isOffBoard ? JUMP_BOARD.width + obstacle.gap + right : left,
		obstacleIndex: state.obstacleIndex + Number(isOffBoard),
		score: state.score + Number(hasPassed),
		isOver: isOverlappingCursor && height < obstacle.height
	};
}

export class JumpGameService extends GameService<JumpSnapshot> {
	private physics = INITIAL_PHYSICS;
	private canvas: JumpCanvas | null = null;
	private frame = 0;
	private previous = 0;

	public constructor(onExit: (best: number) => void) {
		super({ phase: "ready", score: 0, best: 0 }, onExit);
	}

	public attach(element: HTMLCanvasElement) {
		const canvas = new JumpCanvas(element, this.scene);

		this.canvas = canvas;
		document.addEventListener("visibilitychange", this.handleVisibilityChange);

		return () => {
			this.stop();
			canvas.close();
			document.removeEventListener("visibilitychange", this.handleVisibilityChange);
			this.canvas = null;
		};
	}

	public jump() {
		if (this.snapshot.phase === "over") {
			this.physics = INITIAL_PHYSICS;
			this.update({ score: 0 });
		}

		if (this.physics.height === 0) {
			this.physics = { ...this.physics, velocity: JUMP_SPEED };
		}

		if (this.snapshot.phase !== "running") {
			this.update({ phase: "running" });
			this.start();
		}
	}

	protected handlePlayKey({ key, code, repeat }: GameKey) {
		const isOver = this.snapshot.phase === "over";
		const isJump = JUMP_KEYS.has(key) || JUMP_KEYS.has(code);
		const isRestart = key === "Enter" && isOver;
		if (!isJump && !isRestart) {
			return false;
		}

		if (!repeat && (isRestart || !isOver)) {
			this.jump();
		}

		return true;
	}

	protected stop() {
		cancelAnimationFrame(this.frame);
	}

	private get scene(): JumpScene {
		return {
			...this.physics,
			obstacle: getObstacle(this.physics.obstacleIndex)
		};
	}

	private start() {
		this.stop();
		this.previous = performance.now();
		this.frame = requestAnimationFrame(this.handleFrame);
	}

	private readonly handleVisibilityChange = () => {
		if (document.hidden) {
			this.stop();
		} else if (this.snapshot.phase === "running") {
			this.start();
		}
	};

	private readonly handleFrame = (now: number) => {
		this.step((now - this.previous) / 1000);
		this.previous = now;
		this.canvas?.draw(this.scene);

		const { score, isOver } = this.physics;
		if (score !== this.snapshot.score) {
			this.update({ score, best: Math.max(this.snapshot.best, score) });
		}

		if (isOver) {
			this.update({ phase: "over" });
			return;
		}

		this.frame = requestAnimationFrame(this.handleFrame);
	};

	private step(seconds: number) {
		let remaining = seconds;

		while (remaining > 0 && !this.physics.isOver) {
			const stepSeconds = Math.min(remaining, STEP_SECONDS);

			this.physics = advance(this.physics, stepSeconds);
			remaining -= stepSeconds;
		}
	}
}
