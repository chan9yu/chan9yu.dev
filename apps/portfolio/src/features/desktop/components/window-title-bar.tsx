import { cn, tv } from "@dev-blog/ui";
import { ChevronRight, Maximize2, Minimize2, Minus, X } from "lucide-react";
import type { MouseEvent, PointerEvent } from "react";
import { Link } from "react-router";

import type { WindowParent } from "../types/window";
import { isInteractive } from "../utils/is-interactive";
import { CopyLinkButton } from "./copy-link-button";
import { WindowControl } from "./window-control";

const windowTitleBar = tv({
	slots: {
		closeButton: "",
		outlineButton: "border-1.5",
		title: "truncate text-small-strong"
	},
	variants: {
		isTerminal: {
			true: {
				outlineButton: "border-terminal-dim text-terminal-dim",
				title: "text-terminal-dim"
			},
			false: {
				outlineButton: "border-border-default text-text-secondary"
			}
		},
		isFront: {
			true: {},
			false: {}
		}
	},
	compoundVariants: [
		{
			isTerminal: true,
			isFront: true,
			class: {
				closeButton: "bg-terminal-accent text-terminal-bg"
			}
		},
		{
			isTerminal: true,
			isFront: false,
			class: {
				closeButton: "bg-terminal-line text-terminal-dim"
			}
		},
		{
			isTerminal: false,
			isFront: true,
			class: {
				closeButton: "bg-accent-default text-accent-foreground",
				title: "text-text-primary"
			}
		},
		{
			isTerminal: false,
			isFront: false,
			class: {
				closeButton: "bg-bg-muted text-text-secondary",
				title: "text-text-secondary"
			}
		}
	]
});

type WindowTitleBarProps = {
	titleId: string;
	title: string;
	href: string | null;
	parent: WindowParent | null;
	isFront: boolean;
	isTerminal: boolean;
	isMaximized: boolean;
	onClose: () => void;
	onMinimize: () => void;
	onToggleMaximize: () => void;
	onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
	onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
	onPointerEnd: (event: PointerEvent<HTMLDivElement>) => void;
};

export function WindowTitleBar({
	titleId,
	title,
	href,
	parent,
	isFront,
	isTerminal,
	isMaximized,
	onClose,
	onMinimize,
	onToggleMaximize,
	onPointerDown,
	onPointerMove,
	onPointerEnd
}: WindowTitleBarProps) {
	const styles = windowTitleBar({ isFront, isTerminal });
	const MaximizeIcon = isMaximized ? Minimize2 : Maximize2;

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (!isInteractive(event.target)) {
			onPointerDown(event);
		}
	};

	const handleDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
		if (!isInteractive(event.target)) {
			onToggleMaximize();
		}
	};

	return (
		<div
			onPointerDown={handlePointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={onPointerEnd}
			onPointerCancel={onPointerEnd}
			onLostPointerCapture={onPointerEnd}
			onDoubleClick={handleDoubleClick}
			className="flex h-12 shrink-0 touch-none items-center pr-3 pl-3.5 select-none"
		>
			<div className="flex w-30 shrink-0 items-center gap-2">
				<WindowControl aria-label="닫기" onClick={onClose} className={styles.closeButton()}>
					<X aria-hidden size={12} nonScalingStroke />
				</WindowControl>
				<WindowControl aria-label="최소화" onClick={onMinimize} className={styles.outlineButton()}>
					<Minus aria-hidden size={10} strokeWidth={1.5} nonScalingStroke />
				</WindowControl>
				<WindowControl
					aria-label={isMaximized ? "원래 크기로" : "최대화"}
					onClick={onToggleMaximize}
					className={styles.outlineButton()}
				>
					<MaximizeIcon aria-hidden size={10} strokeWidth={1.5} nonScalingStroke />
				</WindowControl>
			</div>
			<h2 id={titleId} className="flex min-w-0 flex-1 items-center justify-center gap-1">
				{parent !== null && (
					<>
						<Link
							to={parent.href}
							className={cn(
								"rounded-6 text-small-md text-text-secondary",
								"hover:text-text-primary focus-visible:control-focus"
							)}
						>
							{parent.title}
						</Link>
						<ChevronRight aria-hidden size={14} className="shrink-0 text-text-tertiary" nonScalingStroke />
					</>
				)}
				<span className={styles.title()}>{title}</span>
			</h2>
			<div className="flex w-30 shrink-0 justify-end">
				{parent !== null && href !== null && <CopyLinkButton to={href} />}
			</div>
		</div>
	);
}
