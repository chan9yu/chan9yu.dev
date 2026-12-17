export const JUMP_BOARD = { width: 480, height: 144, floor: 124 };
export const JUMP_CURSOR = { x: 52, width: 14, height: 24 };

const GROUND_THICKNESS = 2;
const GROUND_DASH = { gap: 32, width: 12, offset: 7 };
const OBSTACLE_FONT_PX = 18;

export type JumpScene = {
	distance: number;
	height: number;
	obstacleX: number;
	obstacle: {
		label: string;
		width: number;
		height: number;
	};
};

export class JumpCanvas {
	private readonly context: CanvasRenderingContext2D;
	private readonly observer: ResizeObserver;
	private scene: JumpScene;

	public constructor(canvas: HTMLCanvasElement, scene: JumpScene) {
		const context = canvas.getContext("2d");
		if (context === null) {
			throw new Error("점프 게임을 그릴 수 없습니다.");
		}

		this.context = context;
		this.scene = scene;
		this.observer = new ResizeObserver(this.resize);
		this.observer.observe(canvas);
		window.addEventListener("resize", this.resize);
	}

	public draw(scene: JumpScene) {
		const { context } = this;
		const { canvas } = context;
		const { width, height, floor } = JUMP_BOARD;
		const { distance, obstacle, obstacleX } = scene;
		const style = getComputedStyle(canvas);
		const getColor = (name: string) => style.getPropertyValue(`--color-terminal-${name}`);

		this.scene = scene;
		context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
		context.clearRect(0, 0, width, height);

		context.fillStyle = getColor("line");
		context.fillRect(0, floor, width, GROUND_THICKNESS);
		for (let x = -(distance % GROUND_DASH.gap); x < width; x += GROUND_DASH.gap) {
			context.fillRect(x, floor + GROUND_DASH.offset, GROUND_DASH.width, GROUND_THICKNESS);
		}

		context.fillStyle = getColor("accent");
		context.fillRect(JUMP_CURSOR.x, floor - JUMP_CURSOR.height - scene.height, JUMP_CURSOR.width, JUMP_CURSOR.height);

		context.fillStyle = getColor("text");
		context.fillRect(obstacleX, floor - obstacle.height, obstacle.width, obstacle.height);

		context.fillStyle = getColor("bg");
		context.font = `bold ${OBSTACLE_FONT_PX}px ${style.fontFamily}`;
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.fillText(obstacle.label, obstacleX + obstacle.width / 2, floor - obstacle.height / 2);
	}

	public close() {
		this.observer.disconnect();
		window.removeEventListener("resize", this.resize);
	}

	private readonly resize = () => {
		const { canvas } = this.context;

		canvas.width = Math.round(canvas.clientWidth * window.devicePixelRatio);
		canvas.height = Math.round(canvas.clientHeight * window.devicePixelRatio);
		this.draw(this.scene);
	};
}
