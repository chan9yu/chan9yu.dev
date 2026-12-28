import { cn } from "@chan9yu/ui";
import type { Dispatch } from "react";
import { useEffectEvent, useId, useLayoutEffect, useMemo, useRef } from "react";

import type { WindowAddressChange } from "../../../shared/lib/app-window";
import { AppWindowContext } from "../../../shared/lib/app-window";
import { PresentationContext } from "../../../shared/lib/presentation";
import type { Viewport } from "../hooks/use-viewport";
import { useWindowDrag } from "../hooks/use-window-drag";
import type { WindowAction, WindowEntry, WindowParent } from "../types/window";
import { toWindowHref } from "../utils/launcher-links";
import type { Rect } from "../utils/window-geometry";
import { animateWindowPhase, animateWindowZoom } from "../utils/window-motion";
import { isWindowVisible } from "../utils/window-stack";
import { WindowTitleBar } from "./window-title-bar";

type DesktopWindowProps = {
	entry: WindowEntry;
	rect: Rect;
	stackIndex: number;
	isFront: boolean;
	parent: WindowParent | null;
	viewport: Viewport;
	isMotionAllowed: boolean;
	onFocus: (key: string) => void;
	onClose: (key: string) => void;
	onReplaceAddress: (key: string, change: WindowAddressChange) => void;
	onMinimize: (key: string) => void;
	dispatch: Dispatch<WindowAction>;
};

export function DesktopWindow({
	entry,
	rect,
	stackIndex,
	isFront,
	parent,
	viewport,
	isMotionAllowed,
	onFocus,
	onClose,
	onReplaceAddress,
	onMinimize,
	dispatch
}: DesktopWindowProps) {
	const titleId = useId();

	const sectionRef = useRef<HTMLElement>(null);
	const zoomFromRef = useRef<DOMRect>(null);
	const handlersRef = useRef({ onClose, onReplaceAddress });

	const { key, phase, app, params, search, hash, isMaximized } = entry;
	const isTerminal = app.desktop.kind === "window" && app.desktop.surface === "terminal";

	const drag = useWindowDrag({
		sectionRef,
		rect,
		viewport,
		isMaximized,
		onMove: (point) => dispatch({ type: "move", key, point })
	});

	useLayoutEffect(() => {
		handlersRef.current = { onClose, onReplaceAddress };
	});

	const content = useMemo(() => {
		const controls = {
			search,
			hash,
			close: () => handlersRef.current.onClose(key),
			replaceAddress: (change: WindowAddressChange) => handlersRef.current.onReplaceAddress(key, change)
		};

		return (
			<AppWindowContext value={controls}>
				<PresentationContext value="window">
					<app.Content params={params} />
				</PresentationContext>
			</AppWindowContext>
		);
	}, [app, params, key, search, hash]);

	const startPhaseMotion = useEffectEvent((section: HTMLElement) => {
		const animation = animateWindowPhase(section, {
			phase,
			rect,
			launchPoint: entry.launchPoint,
			dockPoint: entry.dockPoint,
			isMotionAllowed
		});

		if (animation !== null) {
			animation.onfinish = () => dispatch({ type: phase === "closing" ? "remove" : "settle", key });
		}

		return animation;
	});

	useLayoutEffect(() => {
		const section = sectionRef.current;
		if (section === null) {
			throw new Error("창 요소가 그려지기 전에 움직임을 시작하려 했다");
		}

		const animation = startPhaseMotion(section);

		return () => {
			animation?.cancel();
		};
	}, [phase]);

	useLayoutEffect(() => {
		const section = sectionRef.current;
		const from = zoomFromRef.current;
		zoomFromRef.current = null;

		if (section === null || from === null || !isMotionAllowed) {
			return;
		}

		const animation = animateWindowZoom(section, from);

		return () => {
			animation.cancel();
		};
	}, [isMaximized, isMotionAllowed]);

	const handleFocus = () => {
		onFocus(key);
	};

	const handleClose = () => {
		onClose(key);
	};

	const handleMinimize = () => {
		onMinimize(key);
	};

	const handleToggleMaximize = () => {
		const section = sectionRef.current;
		if (section !== null) {
			zoomFromRef.current = section.getBoundingClientRect();
		}

		dispatch({ type: "toggleMaximize", key });
	};

	return (
		<section
			ref={sectionRef}
			data-window-key={key}
			aria-labelledby={titleId}
			tabIndex={-1}
			inert={!isWindowVisible(entry)}
			onPointerDownCapture={handleFocus}
			onFocus={handleFocus}
			className={cn("pointer-events-auto absolute top-0 left-0 outline-none", phase === "minimized" && "invisible")}
			style={{
				translate: `${rect.x}px ${rect.y}px`,
				width: rect.width,
				height: rect.height,
				zIndex: stackIndex
			}}
		>
			<span aria-hidden className="absolute inset-0 rounded-20 shadow-window-back" />
			<span
				aria-hidden
				className={cn(
					"absolute inset-0",
					"rounded-20 shadow-window",
					"opacity-0 duration-fast ease-move motion-safe:transition-opacity",
					isFront && "opacity-100"
				)}
			/>
			<div
				className={cn(
					"relative flex size-full flex-col overflow-hidden rounded-20 border",
					isTerminal ? "border-terminal-line bg-terminal-bg" : "border-border-default bg-bg-default"
				)}
			>
				<WindowTitleBar
					titleId={titleId}
					title={entry.title}
					href={toWindowHref(entry)}
					parent={parent}
					isFront={isFront}
					isTerminal={isTerminal}
					isMaximized={isMaximized}
					onClose={handleClose}
					onMinimize={handleMinimize}
					onToggleMaximize={handleToggleMaximize}
					onPointerDown={drag.handlePointerDown}
					onPointerMove={drag.handlePointerMove}
					onPointerEnd={drag.handlePointerEnd}
				/>
				<div data-doc-scroll data-print-page={isFront || undefined} className="min-h-0 flex-1 overflow-auto">
					{content}
				</div>
			</div>
		</section>
	);
}
