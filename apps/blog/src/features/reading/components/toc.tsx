"use client";

import type { TocItem } from "@dev-blog/mdx/plugins";
import { DialogTitle, Drawer, IconButton } from "@dev-blog/ui";
import { TextAlignStart, X } from "lucide-react";
import { createPortal } from "react-dom";

import { FloatingActionButton } from "@/shared/components/floating-action-button";

import { useActiveHeading } from "../hooks/use-active-heading";
import { useHydrated } from "../hooks/use-hydrated";
import { useTocNavigation } from "../hooks/use-toc-navigation";
import { TocItems } from "./toc-items";

type TocProps = {
	items: TocItem[];
};

export function Toc({ items }: TocProps) {
	const { activeId, listRef } = useActiveHeading(items);
	const { isMobileOpen, finalFocusRef, handleClick, handleOpenMobile, handleCloseMobile, handleAfterClose } =
		useTocNavigation();
	const isHydrated = useHydrated();

	return (
		<>
			<nav aria-label="목차" className="space-y-4">
				<h2 className="text-caption-md text-text-tertiary">목차</h2>
				<ul ref={listRef} className="max-h-toc space-y-1 overflow-y-auto scroll-smooth pr-2">
					<TocItems items={items} activeId={activeId} placement="rail" onClick={handleClick} />
				</ul>
			</nav>

			{isHydrated &&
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
							finalFocusRef={finalFocusRef}
							side="bottom"
							panelClassName="flex flex-col"
						>
							<div className="flex shrink-0 items-center justify-between border-b border-border-subtle px-6 py-4">
								<DialogTitle className="text-h3-sm text-text-primary">목차</DialogTitle>
								<IconButton label="목차 닫기" icon={<X />} onClick={handleCloseMobile} />
							</div>

							<nav aria-label="목차 (모바일)" className="min-h-0 flex-1 overflow-y-auto p-6">
								<ul>
									<TocItems items={items} activeId={activeId} placement="sheet" onClick={handleClick} />
								</ul>
							</nav>
						</Drawer>
					</>,
					document.body
				)}
		</>
	);
}
