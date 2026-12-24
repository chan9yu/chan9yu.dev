import { cn } from "@dev-blog/ui";

import type { IconArt } from "../../types/icon";

type IconArtworkProps = {
	art: IconArt;
};

export function IconArtwork({ art }: IconArtworkProps) {
	switch (art.kind) {
		case "picture":
			return <img src={art.src} alt="" className="size-full" />;
		case "glyph":
			return (
				<span className={cn("grid size-7/8 place-items-center rounded-app-tile", art.tile)}>
					<art.Glyph className="size-4/7 text-white" strokeWidth={2.5} />
				</span>
			);
		case "mark":
			return (
				<span className={cn("grid size-7/8 place-items-center rounded-app-tile", art.tile)}>
					<img src={art.src} alt="" className="size-9/14" />
				</span>
			);
		case "cover":
			return <img src={art.src} alt="" className="size-7/8 rounded-app-tile object-cover" />;
	}
}
