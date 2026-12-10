"use client";

import type { TocItem } from "@dev-blog/mdx/plugins";
import { cn, Drawer, IconButton } from "@dev-blog/ui";
import { TextAlignStart, X } from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { FloatingActionButton } from "@/shared/components/floating-action-button";
import { useHydrated } from "@/shared/hooks/use-hydrated";

const SCROLL_TOP_THRESHOLD_PX = 100;
const ACTIVE_LINK_MARGIN_PX = 24;
const INTERSECTION_ROOT_MARGIN = "-100px 0px -66% 0px";

const LEVEL_INDENT = {
	1: "pl-3",
	2: "pl-6",
	3: "pl-9"
} as const;

function navigateToHeading(heading: HTMLElement) {
	heading.scrollIntoView();
	window.history.replaceState(null, "", `#${heading.id}`);
	heading.focus({ preventScroll: true });
}

type TocProps = {
	items: TocItem[];
};

export function Toc({ items }: TocProps) {
	const [activeId, setActiveId] = useState<string | null>(null);
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const pendingHeading = useRef<HTMLElement | null>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const mounted = useHydrated();
	const mobileTitleId = useId();

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (window.scrollY < SCROLL_TOP_THRESHOLD_PX) {
					setActiveId(null);
					return;
				}

				const visible = entries.filter((entry) => entry.isIntersecting);
				if (visible.length === 0) {
					return;
				}

				const topmost = visible.reduce((top, entry) =>
					entry.boundingClientRect.top < top.boundingClientRect.top ? entry : top
				);

				setActiveId(topmost.target.id);
			},
			{
				rootMargin: INTERSECTION_ROOT_MARGIN,
				threshold: [0, 0.5, 1]
			}
		);

		items.forEach(({ id }) => {
			const element = document.getElementById(id);
			if (element) {
				observer.observe(element);
			}
		});

		return () => {
			observer.disconnect();
		};
	}, [items]);

	useEffect(() => {
		if (!activeId) return;

		const list = listRef.current;
		if (!list) return;

		const link = Array.from(list.querySelectorAll<HTMLElement>("[data-toc-id]")).find(
			(element) => element.dataset.tocId === activeId
		);
		if (!link) return;

		const listRect = list.getBoundingClientRect();
		const linkRect = link.getBoundingClientRect();
		const overflowTop = linkRect.top - listRect.top - ACTIVE_LINK_MARGIN_PX;
		const overflowBottom = linkRect.bottom - listRect.bottom + ACTIVE_LINK_MARGIN_PX;

		if (overflowTop < 0) {
			list.scrollTop += overflowTop;
			return;
		}

		if (overflowBottom > 0) {
			list.scrollTop += overflowBottom;
		}
	}, [activeId]);

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();

		const id = event.currentTarget.dataset.tocId;
		if (!id) return;

		const element = document.getElementById(id);
		if (!element) return;

		if (isMobileOpen) {
			pendingHeading.current = element;
			setIsMobileOpen(false);
			return;
		}

		navigateToHeading(element);
	};

	const handleOpenMobile = () => setIsMobileOpen(true);
	const handleCloseMobile = () => setIsMobileOpen(false);

	// Dialog가 열기 버튼에 초점을 돌려놓은 뒤 onClose를 호출한다
	const handleAfterClose = () => {
		setIsMobileOpen(false);
		const heading = pendingHeading.current;
		pendingHeading.current = null;
		if (heading) navigateToHeading(heading);
	};

	const renderTocItems = (placement: "rail" | "sheet") =>
		items.map((item) => {
			const isActive = activeId === item.id;
			return (
				<li key={item.id}>
					<a
						href={`#${item.id}`}
						data-toc-id={item.id}
						onClick={handleClick}
						aria-current={isActive ? "location" : undefined}
						className={cn(
							"flex min-h-8 items-center py-1.5 text-caption-md transition-colors pointer-coarse:min-h-11",
							"focus-visible:control-focus-inset",
							LEVEL_INDENT[item.level],
							isActive ? "text-accent-default" : "text-text-secondary hover:text-text-primary",
							placement === "rail" && ["border-l-2", isActive ? "border-accent-default" : "border-transparent"],
							placement === "sheet" && ["rounded-8 pr-3", isActive && "bg-accent-subtle"]
						)}
					>
						{item.text}
					</a>
				</li>
			);
		});

	return (
		<>
			<nav aria-label="목차" className="space-y-4">
				<h2 className="text-caption-md text-text-tertiary">목차</h2>
				<ul ref={listRef} className="max-h-toc space-y-1 overflow-y-auto scroll-smooth pr-2">
					{renderTocItems("rail")}
				</ul>
			</nav>

			{mounted &&
				createPortal(
					<>
						<div className="fixed bottom-4 left-4 z-sticky lg:hidden">
							<FloatingActionButton
								label="목차 열기"
								icon={<TextAlignStart />}
								onClick={handleOpenMobile}
								aria-expanded={isMobileOpen}
								aria-controls="mobile-toc-sheet"
							/>
						</div>

						<Drawer
							id="mobile-toc-sheet"
							open={isMobileOpen}
							onClose={handleAfterClose}
							side="bottom"
							aria-labelledby={mobileTitleId}
							panelClassName="flex flex-col"
						>
							<div className="flex shrink-0 items-center justify-between border-b border-border-subtle px-6 py-4">
								<h2 id={mobileTitleId} className="text-h3-sm text-text-primary">
									목차
								</h2>
								<IconButton label="목차 닫기" icon={<X />} onClick={handleCloseMobile} />
							</div>

							<nav aria-label="목차 (모바일)" className="min-h-0 flex-1 overflow-y-auto p-6">
								<ul>{renderTocItems("sheet")}</ul>
							</nav>
						</Drawer>
					</>,
					document.body
				)}
		</>
	);
}
