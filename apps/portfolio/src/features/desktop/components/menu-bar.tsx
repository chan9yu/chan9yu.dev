import { cn } from "@dev-blog/ui";
import { Search } from "lucide-react";
import type { MouseEvent } from "react";
import { Link } from "react-router";

import blogFavicon from "../../../shared/assets/images/blog-favicon.png";
import { ThemeButton } from "../../../shared/components/shell/theme-button";
import { useClock } from "../../../shared/hooks/use-clock";
import { formatDateTime } from "../../../shared/lib/time";
import type { MenuItem } from "../../../shared/types/layout";
import type { OpenWindowHandler } from "./launch-control";
import { LaunchControl } from "./launch-control";

const FOCUS_RING_CLASS = "focus-visible:outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2";
const SEARCH_BUTTON_CLASS = cn(
	"bg-bg-default relative flex h-8 w-42 cursor-pointer items-center gap-1.5 rounded-full pr-1.5 pl-3",
	FOCUS_RING_CLASS
);

function isRouteTo(item: MenuItem, path: string | null) {
	return item.target.kind === "route" && item.target.to === path;
}

function MenuClock() {
	const { now } = useClock();

	return (
		<time dateTime={now.toISOString()} className="text-caption-md text-desktop-text-dim px-1">
			{formatDateTime(now)}
		</time>
	);
}

type MenuBarProps = {
	items: readonly MenuItem[];
	currentPath: string | null;
	toRouteHref: (to: string) => string;
	onOpenSearch: (opener: HTMLElement) => void;
	onOpenWindow: OpenWindowHandler;
};

export function MenuBar({ items, currentPath, toRouteHref, onOpenSearch, onOpenWindow }: MenuBarProps) {
	function handleSearchClick(event: MouseEvent<HTMLButtonElement>) {
		onOpenSearch(event.currentTarget);
	}

	return (
		<header className="relative z-30 flex h-11 items-center justify-between pr-3 pl-4">
			<nav aria-label="주 메뉴" className="flex items-center gap-2">
				<Link
					to={toRouteHref("/")}
					className={cn(
						"rounded-8 text-label-md text-desktop-text flex h-10 items-center gap-2 pr-2 font-bold",
						FOCUS_RING_CLASS
					)}
				>
					<img src={blogFavicon} alt="" className="rounded-6 size-5 border border-white/16" />
					개발자 여찬규
				</Link>
				<ul className="flex items-center">
					{items.map((item) => {
						const isCurrent = isRouteTo(item, currentPath);

						return (
							<li key={item.label}>
								<LaunchControl
									target={item.target}
									current={isCurrent}
									toRouteHref={toRouteHref}
									onOpenWindow={onOpenWindow}
									className={cn(
										"rounded-8 text-label-md flex h-10 items-center px-3",
										isCurrent ? "text-desktop-text" : "text-desktop-text-dim hover:text-desktop-text",
										FOCUS_RING_CLASS
									)}
								>
									{item.label}
								</LaunchControl>
							</li>
						);
					})}
				</ul>
			</nav>
			<div className="flex items-center gap-2">
				<button
					type="button"
					aria-haspopup="dialog"
					aria-keyshortcuts="Meta+K Control+K"
					onClick={handleSearchClick}
					className={SEARCH_BUTTON_CLASS}
				>
					<Search aria-hidden className="text-text-tertiary shrink-0" size={15} nonScalingStroke />
					<span className="text-caption-md text-text-tertiary min-w-0 flex-1 text-left">검색</span>
					<span
						aria-hidden
						className="border-border-control pointer-events-none absolute inset-0 rounded-full border"
					/>
					<kbd
						aria-hidden
						className="rounded-6 border-border-default text-key-md text-text-tertiary inline-flex h-5 shrink-0 items-center border px-1.5 font-sans"
					>
						⌘K
					</kbd>
				</button>
				<ThemeButton className="rounded-8 text-desktop-text-dim hover:text-desktop-text" />
				<MenuClock />
			</div>
		</header>
	);
}
