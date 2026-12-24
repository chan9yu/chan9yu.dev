import { type Direction } from "../services/snake-game-service";

export const DIRECTION_BUTTONS: readonly { direction: Direction; label: string }[] = [
	{ direction: "left", label: "왼쪽" },
	{ direction: "up", label: "위" },
	{ direction: "down", label: "아래" },
	{ direction: "right", label: "오른쪽" }
];

export const TOGGLE_LABEL = { ready: "시작", running: "일시정지", paused: "계속", over: "다시" };
