import { cn } from "@dev-blog/ui";
import { type KeyboardEvent, type PropsWithChildren, type RefObject, useEffect } from "react";

import type { GameKey } from "../services/game-service";

type GameFrameProps = PropsWithChildren<{
	ref: RefObject<HTMLDivElement | null>;
	label: string;
	onKey: (key: GameKey) => boolean;
	className?: string;
}>;

export function GameFrame({ ref, label, onKey, className, children }: GameFrameProps) {
	useEffect(() => {
		ref.current?.focus();
	}, [ref]);

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const isModified = event.altKey || event.metaKey || event.ctrlKey;
		const isButtonKey = event.target instanceof HTMLButtonElement && (event.key === " " || event.key === "Enter");
		if (isModified || isButtonKey) {
			return;
		}

		if (onKey(event)) {
			event.preventDefault();
		}
	};

	return (
		<div
			ref={ref}
			role="group"
			tabIndex={0}
			aria-label={label}
			onKeyDown={handleKeyDown}
			className={cn(
				"flex w-full flex-col gap-2",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terminal-accent",
				className
			)}
		>
			{children}
		</div>
	);
}
