import { cn } from "@chan9yu/ui";

import { usePresentation } from "../../hooks/use-presentation";
import type { GalleryItem } from "../../types/gallery";
import { Figure } from "./figure";
import { SwipeableGallery } from "./swipeable-gallery";

type GalleryProps = {
	kind: "phone" | "screen";
	items: readonly GalleryItem[];
};

export function Gallery({ kind, items }: GalleryProps) {
	const isScreen = usePresentation() === "screen";
	if (isScreen && items.length > 1) {
		return <SwipeableGallery items={items} kind={kind} />;
	}

	return (
		<ul
			className={cn(
				"grid gap-3 py-1.5",
				items.length === 1 ? "grid-cols-1" : kind === "phone" ? "grid-cols-3" : "grid-cols-2"
			)}
		>
			{items.map((item) => (
				<li key={item.src}>
					<Figure {...item} width={kind === "phone" ? "phone" : "full"} />
				</li>
			))}
		</ul>
	);
}
