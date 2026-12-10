import { cn } from "@dev-blog/ui";
import type { UIEvent } from "react";
import { useState } from "react";

import { usePresentation } from "../../../shared/lib/presentation";

type ScreenshotProps = {
	caption: string;
};

function Screenshot({ caption }: ScreenshotProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<figure className="flex flex-col gap-2">
			<div aria-hidden className={cn("w-full rounded-12 bg-bg-muted", isScreen ? "h-40.75" : "h-54.5")} />
			<figcaption className="text-small-md text-text-secondary">{caption}</figcaption>
		</figure>
	);
}

type SwipeableGalleryProps = {
	screens: readonly string[];
};

function SwipeableGallery({ screens }: SwipeableGalleryProps) {
	const [currentIndex, setCurrentIndex] = useState(0);

	const handleScroll = (event: UIEvent<HTMLUListElement>) => {
		const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
		const maxScroll = scrollWidth - clientWidth;
		setCurrentIndex(maxScroll > 0 ? Math.round((scrollLeft / maxScroll) * (screens.length - 1)) : 0);
	};

	return (
		<div className="flex flex-col gap-2.5 pt-1.5">
			<ul
				tabIndex={0}
				aria-label="서비스 화면"
				onScroll={handleScroll}
				className={cn(
					"flex snap-x snap-mandatory gap-3 overflow-x-auto",
					"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
				)}
			>
				{screens.map((caption) => (
					<li key={caption} className="w-65 shrink-0 snap-start">
						<Screenshot caption={caption} />
					</li>
				))}
			</ul>
			<div aria-hidden className="flex justify-center gap-1.5 pt-1">
				{screens.map((caption, index) => (
					<span
						key={caption}
						className={cn("size-1.5 rounded-full", index === currentIndex ? "bg-text-primary" : "bg-border-default")}
					/>
				))}
			</div>
		</div>
	);
}

type ScreenshotGalleryProps = {
	screens: readonly string[];
};

export function ScreenshotGallery({ screens }: ScreenshotGalleryProps) {
	if (usePresentation() === "screen") {
		return <SwipeableGallery screens={screens} />;
	}

	return (
		<ul className="grid grid-cols-2 gap-6 pt-1.5">
			{screens.map((caption) => (
				<li key={caption}>
					<Screenshot caption={caption} />
				</li>
			))}
		</ul>
	);
}
