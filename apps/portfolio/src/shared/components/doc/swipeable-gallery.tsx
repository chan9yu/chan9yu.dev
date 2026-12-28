import { cn } from "@chan9yu/ui";
import type { UIEvent } from "react";
import { useState } from "react";

import type { GalleryItem } from "../../types/gallery";
import { Figure } from "./figure";

type SwipeableGalleryProps = {
	items: readonly GalleryItem[];
	kind: "phone" | "screen";
};

export function SwipeableGallery({ items, kind }: SwipeableGalleryProps) {
	const [currentIndex, setCurrentIndex] = useState(0);

	const handleScroll = (event: UIEvent<HTMLUListElement>) => {
		const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
		const maxScroll = scrollWidth - clientWidth;
		setCurrentIndex(maxScroll > 0 ? Math.round((scrollLeft / maxScroll) * (items.length - 1)) : 0);
	};

	return (
		<div className="flex flex-col gap-2.5 pt-1.5">
			<ul
				tabIndex={0}
				aria-label="그림 모음"
				onScroll={handleScroll}
				className={cn(
					"flex snap-x snap-mandatory gap-3 overflow-x-auto p-1 print:grid print:overflow-visible",
					kind === "phone" && "print:grid-cols-3",
					"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
				)}
			>
				{items.map((item) => (
					<li key={item.src} className={cn("shrink-0 snap-start print:w-full", kind === "phone" ? "w-3/5" : "w-full")}>
						<Figure {...item} />
					</li>
				))}
			</ul>
			<div aria-hidden className="flex justify-center gap-1.5 pt-1 print:hidden">
				{items.map((item, index) => (
					<span
						key={item.src}
						className={cn("size-1.5 rounded-full", index === currentIndex ? "bg-text-primary" : "bg-border-default")}
					/>
				))}
			</div>
		</div>
	);
}
