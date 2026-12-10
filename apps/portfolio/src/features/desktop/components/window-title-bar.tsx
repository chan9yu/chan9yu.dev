import { cn } from "@dev-blog/ui";
import { Check, ChevronRight, CircleAlert, LinkIcon, Maximize2, Minimize2, Minus, X } from "lucide-react";
import type { MouseEvent, PointerEvent } from "react";
import { Link, useHref } from "react-router";

import type { CopyStatus } from "../../../shared/hooks/use-clipboard";
import { useClipboard } from "../../../shared/hooks/use-clipboard";

export interface WindowParent {
	title: string;
	href: string;
}

const WINDOW_CONTROL_CLASS = cn(
	"grid size-4.5 shrink-0 place-items-center rounded-6",
	"cursor-pointer focus-visible:control-focus"
);
const FEEDBACK_DURATION_MS = 1600;

const COPY_STATUS_MESSAGE: Record<CopyStatus, string> = {
	idle: "",
	copied: "링크를 복사했습니다",
	failed: "링크를 복사하지 못했습니다"
};

const COPY_STATUS_ICON = { idle: LinkIcon, copied: Check, failed: CircleAlert } as const;

function isInteractive(target: EventTarget) {
	return target instanceof Element && target.closest("button, a") !== null;
}

function getCloseButtonClass(isFront: boolean, isTerminal: boolean) {
	if (isTerminal) {
		return isFront ? "bg-terminal-accent text-terminal-bg" : "bg-terminal-line text-terminal-dim";
	}

	return isFront ? "bg-accent-default text-accent-foreground" : "bg-bg-muted text-text-secondary";
}

type CopyLinkButtonProps = {
	to: string;
};

function CopyLinkButton({ to }: CopyLinkButtonProps) {
	const href = useHref(to);
	const { copy, status } = useClipboard(FEEDBACK_DURATION_MS);
	const Icon = COPY_STATUS_ICON[status];

	const handleCopyLink = () => {
		void copy(new URL(href, window.location.origin).href);
	};

	return (
		<>
			<button
				type="button"
				onClick={handleCopyLink}
				className={cn(
					"flex h-7 items-center gap-1.5 rounded-8 px-2",
					"text-caption-md text-text-secondary",
					"cursor-pointer hover:text-text-primary focus-visible:control-focus"
				)}
			>
				<Icon aria-hidden size={14} nonScalingStroke />
				{status === "failed" ? "복사 실패" : "링크 복사"}
			</button>
			<span role="status" className="sr-only">
				{COPY_STATUS_MESSAGE[status]}
			</span>
		</>
	);
}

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
	const outlineClass = isTerminal
		? "border-terminal-dim text-terminal-dim"
		: "border-border-default text-text-secondary";
	const titleColorClass = isTerminal ? "text-terminal-dim" : isFront ? "text-text-primary" : "text-text-secondary";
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
				<button
					type="button"
					aria-label="닫기"
					onClick={onClose}
					className={cn(WINDOW_CONTROL_CLASS, getCloseButtonClass(isFront, isTerminal))}
				>
					<X aria-hidden size={12} nonScalingStroke />
				</button>
				<button
					type="button"
					aria-label="최소화"
					onClick={onMinimize}
					className={cn(WINDOW_CONTROL_CLASS, "border-1.5", outlineClass)}
				>
					<Minus aria-hidden size={10} strokeWidth={1.5} nonScalingStroke />
				</button>
				<button
					type="button"
					aria-label={isMaximized ? "원래 크기로" : "최대화"}
					onClick={onToggleMaximize}
					className={cn(WINDOW_CONTROL_CLASS, "border-1.5", outlineClass)}
				>
					<MaximizeIcon aria-hidden size={10} strokeWidth={1.5} nonScalingStroke />
				</button>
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
				<span className={cn("truncate text-small-strong", titleColorClass)}>{title}</span>
			</h2>
			<div className="flex w-30 shrink-0 justify-end">
				{parent !== null && href !== null && <CopyLinkButton to={href} />}
			</div>
		</div>
	);
}
