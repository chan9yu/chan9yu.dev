import { cpSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

import { listSlugs } from "@dev-blog/mdx/node";

const POSTS_DIR = join(process.cwd(), "..", "..", "contents", "blog", "posts");
const PUBLIC_POSTS_DIR = join(process.cwd(), "public", "posts");

function listFiles(directory) {
	const files = [];

	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const filePath = join(directory, entry.name);
		if (entry.isDirectory()) {
			files.push(...listFiles(filePath));
		} else {
			files.push(filePath);
		}
	}

	return files;
}

function isImageUpToDate(sourcePath, destinationPath) {
	const source = statSync(sourcePath);
	const destination = statSync(destinationPath, { throwIfNoEntry: false });

	// 이름만 바꾼 파일은 수정 시각이 그대로라 크기도 비교한다
	return !!destination && destination.mtimeMs >= source.mtimeMs && destination.size === source.size;
}

function copyChangedImages(slugs) {
	let copiedCount = 0;
	let skippedCount = 0;

	for (const slug of slugs) {
		const sourceDir = join(POSTS_DIR, slug, "images");
		const destinationDir = join(PUBLIC_POSTS_DIR, slug, "images");
		if (!statSync(sourceDir, { throwIfNoEntry: false })?.isDirectory()) continue;

		for (const sourcePath of listFiles(sourceDir)) {
			const relativePath = relative(sourceDir, sourcePath);
			const destinationPath = join(destinationDir, relativePath);
			if (isImageUpToDate(sourcePath, destinationPath)) {
				skippedCount++;
				continue;
			}

			mkdirSync(dirname(destinationPath), { recursive: true });
			cpSync(sourcePath, destinationPath);
			copiedCount++;
			console.log(`  복사 ${slug}/images/${relativePath}`);
		}
	}

	return {
		copiedCount,
		skippedCount
	};
}

function removeOrphanedImageDirs(sourceSlugs) {
	let removedCount = 0;
	mkdirSync(PUBLIC_POSTS_DIR, { recursive: true });

	for (const entry of readdirSync(PUBLIC_POSTS_DIR, { withFileTypes: true })) {
		if (!entry.isDirectory() || sourceSlugs.has(entry.name)) continue;

		const imagesDir = join(PUBLIC_POSTS_DIR, entry.name, "images");
		if (!statSync(imagesDir, { throwIfNoEntry: false })?.isDirectory()) continue;

		rmSync(imagesDir, { recursive: true, force: true });
		removedCount++;
		console.log(`  제거 public/posts/${entry.name}/images`);
	}

	return removedCount;
}

function copyImages() {
	if (!statSync(POSTS_DIR, { throwIfNoEntry: false })) {
		console.log("[copy-images] contents/blog/posts/ 폴더가 없어 건너뜁니다.");
		return;
	}

	const sourceSlugs = new Set(listSlugs(POSTS_DIR));
	const { copiedCount, skippedCount } = copyChangedImages(sourceSlugs);
	const removedCount = removeOrphanedImageDirs(sourceSlugs);

	console.log(`\n[copy-images] 완료. 복사 ${copiedCount}개, 스킵 ${skippedCount}개, 제거 ${removedCount}개`);
}

if (import.meta.main) {
	copyImages();
}
