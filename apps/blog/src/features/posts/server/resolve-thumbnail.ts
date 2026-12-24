import fs from "node:fs";
import path from "node:path";

import { isExternalPost } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

const PLACEHOLDER_COUNT = 5;

function hashSlug(slug: string) {
	let hash = 0x811c9dc5;
	for (let index = 0; index < slug.length; index += 1) {
		hash ^= slug.charCodeAt(index);
		hash = Math.imul(hash, 0x01000193) >>> 0;
	}

	return hash;
}

function placeholderForSlug(slug: string) {
	const bucket = (hashSlug(slug) % PLACEHOLDER_COUNT) + 1;
	return `/images/placeholders/cover-${bucket}.png`;
}

export function publicFilePath(routePath: string) {
	return path.join(process.cwd(), "public", routePath);
}

export function resolveThumbnail(thumbnail: string | null, slug: string) {
	if (!thumbnail) {
		return {
			src: null,
			shareImage: undefined
		};
	}

	const file = fs.statSync(publicFilePath(thumbnail), { throwIfNoEntry: false });
	if (file?.isFile()) {
		return {
			src: thumbnail,
			shareImage: thumbnail
		};
	}

	console.warn(
		`[resolveThumbnail] "${thumbnail}" 파일이 없어 글에는 대체 이미지를 표시하고 공유 카드는 제목으로 만듭니다.`
	);

	return {
		src: placeholderForSlug(slug),
		shareImage: undefined
	};
}

export function resolvePostThumbnails<TPost extends ListedPost>(posts: TPost[]): TPost[] {
	return posts.map((post) =>
		isExternalPost(post) ? post : { ...post, thumbnail: resolveThumbnail(post.thumbnail, post.slug).src }
	);
}
