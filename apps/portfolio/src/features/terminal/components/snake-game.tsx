import { cn } from "@dev-blog/ui";
import { useEffect, useRef, useSyncExternalStore } from "react";

import { DIRECTION_BUTTONS, TOGGLE_LABEL } from "../constants/snake-game";
import type { GameKey } from "../services/game-service";
import { SNAKE_CELLS, type SnakeGameService } from "../services/snake-game-service";
import { GameFrame } from "./game-frame";
import { TerminalButton } from "./terminal-button";

type SnakeGameProps = {
	service: SnakeGameService;
};

export function SnakeGame({ service }: SnakeGameProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const { body, food, status, score, best } = useSyncExternalStore(service.subscribe, service.getSnapshot);
	const isOver = status === "over";
	const occupied = new Set(body);

	useEffect(() => service.connect(), [service]);

	useEffect(() => {
		if (isOver && rootRef.current?.contains(document.activeElement)) {
			rootRef.current.focus();
		}
	}, [isOver]);

	const handleKey = (key: GameKey) => service.handleKey(key);
	const handleToggle = () => service.toggle();
	const handleExit = () => service.exit();

	return (
		<GameFrame
			ref={rootRef}
			label="지렁이 게임. 방향키나 WASD로 시작과 이동, Space로 일시정지와 계속, Enter로 다시, Esc로 나가기"
			onKey={handleKey}
			className="max-w-md"
		>
			<p aria-hidden>
				점수 {score}점, 최고 {best}점
			</p>
			<div className="relative border border-terminal-line">
				<div aria-hidden className="grid grid-cols-20">
					{SNAKE_CELLS.map((cell) => (
						<div key={cell} className="aspect-square p-px">
							<div
								className={cn(
									"size-full",
									occupied.has(cell) && "bg-terminal-accent",
									cell === food && "rounded-full bg-terminal-text"
								)}
							/>
						</div>
					))}
				</div>
				<div aria-live="polite" aria-atomic="true" className="absolute inset-0 grid place-items-center text-center">
					{isOver && (
						<p className="bg-terminal-bg px-3 py-2">
							끝났습니다. {score}점<br />
							Enter 다시, Esc 나가기
						</p>
					)}
				</div>
				{status === "paused" && (
					<p className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-terminal-bg text-center">일시정지</p>
				)}
			</div>
			<p className="text-terminal-dim">방향키나 WASD로 이동, Space 일시정지, Esc 나가기</p>
			<div className="flex flex-wrap gap-2">
				{DIRECTION_BUTTONS.map(({ direction, label }) => {
					const handleClick = () => service.turn(direction);

					return (
						<TerminalButton key={direction} disabled={isOver || status === "paused"} onClick={handleClick}>
							{label}
						</TerminalButton>
					);
				})}
				<TerminalButton onClick={handleToggle}>{TOGGLE_LABEL[status]}</TerminalButton>
				<TerminalButton onClick={handleExit}>그만</TerminalButton>
			</div>
		</GameFrame>
	);
}
