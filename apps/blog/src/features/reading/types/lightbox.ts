import type { LightboxImage } from "../context/lightbox-context";

export type LightboxState = {
	images: ReadonlyArray<LightboxImage>;
	index: number;
	open: boolean;
};
