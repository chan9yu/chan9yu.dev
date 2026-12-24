import { usePresentation } from "../../../shared/hooks/use-presentation";
import { Screenshot } from "./screenshot";
import { SwipeableGallery } from "./swipeable-gallery";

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
