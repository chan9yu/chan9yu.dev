import dynamic from "next/dynamic";

import type { LightboxState } from "../types/lightbox";

export const LazyImageLightbox = dynamic(
	() => import("../components/image-lightbox").then((module) => module.ImageLightbox),
	{ ssr: false }
);

export const INITIAL_STATE: LightboxState = { images: [], index: 0, open: false };
