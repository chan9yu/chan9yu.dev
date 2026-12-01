import { fileToDataUri } from "@/shared/lib/file-to-data-uri";
import type { PostSummary } from "@/shared/types/post";

import { publicFilePath, resolveThumbnail } from "./resolve-thumbnail";

const RASTER_EXT = /\.(png|jpe?g|webp|gif)$/i;

export function resolveCardImageDataUri(post: PostSummary) {
	const { src } = resolveThumbnail(post.thumbnail, post.slug);
	if (!src || !RASTER_EXT.test(src)) {
		return null;
	}

	return fileToDataUri(publicFilePath(src));
}
