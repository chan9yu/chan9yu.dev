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

const SEARCH_BUTTON_CLASS = cn(
	"relative flex h-8 w-42 items-center gap-1.5 pr-1.5 pl-3",
	"rounded-full bg-bg-default",
	"cursor-pointer focus-visible:control-focus"
);

function MenuClock() {
	const { now } = useClock();

	return (
		<time dateTime={now.toISOString()} className="px-1 text-caption-md text-desktop-text-dim">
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
	const handleSearchClick = (event: MouseEvent<HTMLButtonElement>) => {
		onOpenSearch(event.currentTarget);
	};

	return (
		<header className="relative z-30 flex h-11 items-center justify-between pr-3 pl-4">
			<nav aria-label="주 메뉴" className="flex items-center gap-2">
				<Link
					to={toRouteHref("/")}
					className={cn(
						"flex h-10 items-center gap-2 rounded-8 pr-2",
						"text-label-md font-bold text-desktop-text focus-visible:control-focus"
					)}
				>
					<img src={blogFavicon} alt="" className="size-5 rounded-6 border border-white/16" />
					개발자 여찬규
				</Link>
				<ul className="flex items-center">
					{items.map((item) => {
						const isCurrent = item.target.kind === "route" && item.target.to === currentPath;

						return (
							<li key={item.label}>
								<LaunchControl
									target={item.target}
									current={isCurrent}
									toRouteHref={toRouteHref}
									onOpenWindow={onOpenWindow}
									className={cn(
										"flex h-10 items-center rounded-8 px-3 text-label-md focus-visible:control-focus",
										isCurrent ? "text-desktop-text" : "text-desktop-text-dim hover:text-desktop-text"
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
					<Search aria-hidden className="shrink-0 text-text-tertiary" size={15} nonScalingStroke />
					<span className="min-w-0 flex-1 text-left text-caption-md text-text-tertiary">검색</span>
					<span
						aria-hidden
						className="pointer-events-none absolute inset-0 rounded-full border border-border-control"
					/>
					<kbd
						aria-hidden
						className={cn(
							"inline-flex h-5 shrink-0 items-center px-1.5",
							"rounded-6 border border-border-default",
							"font-sans text-key-md text-text-tertiary"
						)}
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
