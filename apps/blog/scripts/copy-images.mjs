#!/usr/bin/env node

import { cpSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const CONTENTS_DIR = join(process.cwd(), "..", "..", "contents", "posts");
const PUBLIC_DIR = join(process.cwd(), "public", "posts");

function collectFiles(dir) {
	const result = [];
	const entries = readdirSync(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			result.push(...collectFiles(fullPath));
		} else {
			result.push(fullPath);
		}
	}

	return result;
}

function main() {
	let copied = 0;
	let skipped = 0;
	let pruned = 0;

	if (!statSync(CONTENTS_DIR, { throwIfNoEntry: false })) {
		console.log("[copy-images] contents/posts/ 폴더가 없어 건너뜁니다.");
		return;
	}

	const sourceSlugs = new Set(
		readdirSync(CONTENTS_DIR, { withFileTypes: true })
			.filter((entry) => entry.isDirectory() && !entry.name.startsWith("@"))
			.map((entry) => entry.name)
	);

	for (const slug of sourceSlugs) {
		const srcImagesDir = join(CONTENTS_DIR, slug, "images");
		const destImagesDir = join(PUBLIC_DIR, slug, "images");

		if (!statSync(srcImagesDir, { throwIfNoEntry: false })?.isDirectory()) continue;

		for (const srcFile of collectFiles(srcImagesDir)) {
			const relPath = relative(srcImagesDir, srcFile);
			const destFile = join(destImagesDir, relPath);
			const srcStat = statSync(srcFile);
			const destStat = statSync(destFile, { throwIfNoEntry: false });

			// 이름만 바꾼 파일은 수정 시각이 그대로라 크기도 비교한다
			if (destStat && destStat.mtimeMs >= srcStat.mtimeMs && destStat.size === srcStat.size) {
				skipped++;
				continue;
			}

			mkdirSync(dirname(destFile), { recursive: true });
			cpSync(srcFile, destFile);
			copied++;
			console.log(`  복사 ${slug}/images/${relPath}`);
		}
	}

	mkdirSync(PUBLIC_DIR, { recursive: true });
	for (const entry of readdirSync(PUBLIC_DIR, { withFileTypes: true })) {
		if (!entry.isDirectory() || sourceSlugs.has(entry.name)) continue;

		const destImagesDir = join(PUBLIC_DIR, entry.name, "images");
		if (!statSync(destImagesDir, { throwIfNoEntry: false })?.isDirectory()) continue;

		rmSync(destImagesDir, { recursive: true, force: true });
		pruned++;
		console.log(`  제거 public/posts/${entry.name}/images`);
	}

	console.log(`\n[copy-images] 완료. 복사 ${copied}개, 스킵 ${skipped}개, 제거 ${pruned}개`);
}

main();
