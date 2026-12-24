import type { TocItem } from "@dev-blog/mdx/plugins";
import { useEffect, useRef, useState } from "react";

import { ACTIVE_LINK_MARGIN_PX, INTERSECTION_ROOT_MARGIN, SCROLL_TOP_THRESHOLD_PX } from "../constants/toc";

export function useActiveHeading(items: TocItem[]) {
	const [activeId, setActiveId] = useState<string | null>(null);
	const listRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (window.scrollY < SCROLL_TOP_THRESHOLD_PX) {
					setActiveId(null);
					return;
				}

				const visibleHeadings = entries.filter((entry) => entry.isIntersecting);
				if (visibleHeadings.length === 0) {
					return;
				}

				const topmost = visibleHeadings.reduce((top, entry) =>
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
		if (!activeId) {
			return;
		}

		const list = listRef.current;
		if (!list) {
			return;
		}

		const link = Array.from(list.querySelectorAll<HTMLElement>("[data-toc-id]")).find(
			(element) => element.dataset.tocId === activeId
		);
		if (!link) {
			return;
		}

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

	return {
		activeId,
		listRef
	};
}
