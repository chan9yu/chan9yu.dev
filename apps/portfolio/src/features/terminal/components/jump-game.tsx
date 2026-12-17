import { useCallback, useRef, useSyncExternalStore } from "react";

import type { GameKey } from "../services/game-service";
import { JUMP_BOARD } from "../services/jump-canvas";
import type { JumpGameService } from "../services/jump-game-service";
import { GameFrame } from "./game-frame";
import { TerminalButton } from "./terminal-button";

type JumpGameProps = {
	service: JumpGameService;
};

export function JumpGame({ service }: JumpGameProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const { phase, score, best } = useSyncExternalStore(service.subscribe, service.getSnapshot);
	const isOver = phase === "over";
	const attachCanvas = useCallback((canvas: HTMLCanvasElement) => service.attach(canvas), [service]);

	const handleKey = (key: GameKey) => service.handleKey(key);
	const handleExit = () => service.exit();
	const handleJump = () => {
		rootRef.current?.focus({ preventScroll: true });
		service.jump();
	};

	return (
		<GameFrame
			ref={rootRef}
			label="장애물 넘기. Space, 위 방향키, W 또는 판을 눌러 점프합니다. Enter로 다시 시작하고 Esc로 나갑니다."
			onKey={handleKey}
		>
			<div aria-hidden className="flex justify-between">
				<span>{score}점</span>
				<span className="text-terminal-dim">최고 {best}점</span>
			</div>
			<div className="relative">
				<canvas
					ref={attachCanvas}
					style={{ aspectRatio: JUMP_BOARD.width / JUMP_BOARD.height }}
					aria-hidden
					onClick={handleJump}
					className="block h-auto w-full cursor-pointer touch-manipulation bg-terminal-bg"
				/>
				<div aria-live="polite" className="pointer-events-none absolute inset-0 grid place-items-center">
					{isOver && (
						<div className="bg-terminal-bg px-3 py-1 text-center">
							<p>끝났습니다. {score}점</p>
							<p>Enter 다시, Esc 나가기</p>
						</div>
					)}
				</div>
			</div>
			<p className="text-terminal-dim">Space, 위 방향키, W로 점프, Esc 나가기</p>
			<div className="flex gap-2">
				<TerminalButton onClick={handleJump}>{isOver ? "다시" : "점프"}</TerminalButton>
				<TerminalButton onClick={handleExit}>그만</TerminalButton>
			</div>
		</GameFrame>
	);
}
