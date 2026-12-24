import { tv } from "@dev-blog/ui";

import { ICON_ART } from "../../constants/app-icon";
import type { AppIconName } from "../../types/app";
import type { AppIconSize } from "../../types/icon";
import { IconArtwork } from "./icon-artwork";

const appIcon = tv({
	base: "grid shrink-0 place-items-center drop-shadow-app-icon",
	variants: {
		size: {
			40: "size-10",
			48: "size-12",
			56: "size-14",
			60: "size-15",
			64: "size-16"
		}
	}
});

type AppIconProps = {
	name: AppIconName;
	size: AppIconSize;
};

export function AppIcon({ name, size }: AppIconProps) {
	return (
		<span aria-hidden className={appIcon({ size })}>
			<IconArtwork art={ICON_ART[name]} />
		</span>
	);
}
