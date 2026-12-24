import { cn } from "@dev-blog/ui";

import { usePresentation } from "../../../shared/hooks/use-presentation";

type ScreenshotProps = {
	caption: string;
};

export function Screenshot({ caption }: ScreenshotProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<figure className="flex flex-col gap-2">
			<div aria-hidden className={cn("w-full rounded-12 bg-bg-muted", isScreen ? "h-40.75" : "h-54.5")} />
			<figcaption className="text-small-md text-text-secondary">{caption}</figcaption>
		</figure>
	);
}
