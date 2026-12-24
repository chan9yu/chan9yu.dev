import { readdirSync } from "node:fs";
import { join } from "node:path";

import { listSlugs, readFrontmatter } from "@dev-blog/mdx/node";

import { SLUG_MAX_LENGTH, validateSlug } from "../src/shared/lib/slug.ts";

const POSTS_DIR = "../../contents/blog/posts";
const SERIES_DIR = "../../contents/blog/series";
const TITLE_MAX_LENGTH = 60;
const DESCRIPTION_MIN_LENGTH = 120;
const DESCRIPTION_MAX_LENGTH = 160;

function isMissingText(value) {
	return typeof value !== "string" || !value.trim();
}

function validatePostFrontmatter({ title, description, slug }, directoryName) {
	const errors = [];

	if (isMissingText(title)) {
		errors.push("title 누락");
	} else if (title.length > TITLE_MAX_LENGTH) {
		errors.push(`title ${title.length}자, 한도 ${TITLE_MAX_LENGTH}자 초과`);
	}

	if (isMissingText(description)) {
		errors.push("description 누락");
	} else if (description.length < DESCRIPTION_MIN_LENGTH) {
		errors.push(`description ${description.length}자, 최소 ${DESCRIPTION_MIN_LENGTH}자 미달`);
	} else if (description.length > DESCRIPTION_MAX_LENGTH) {
		errors.push(`description ${description.length}자, 최대 ${DESCRIPTION_MAX_LENGTH}자 초과`);
	}

	if (isMissingText(slug)) {
		errors.push("slug 누락");
	} else if (slug.length > SLUG_MAX_LENGTH) {
		errors.push(`slug ${slug.length}자, 한도 ${SLUG_MAX_LENGTH}자 초과`);
	} else if (!validateSlug(slug)) {
		errors.push(`slug "${slug}"는 영문 소문자와 숫자, 하이픈만 허용`);
	} else if (slug !== directoryName) {
		errors.push(`slug "${slug}"와 디렉토리명 "${directoryName}"이 다르다`);
	}

	return errors;
}

function validateSeriesFrontmatter({ title, description }) {
	const errors = [];
	if (isMissingText(title)) errors.push("title 누락");
	if (isMissingText(description)) errors.push("description 누락");
	return errors;
}

function validatePosts(slugs) {
	const violations = [];
	const seriesNames = new Set();

	for (const slug of slugs) {
		const filePath = join(POSTS_DIR, slug, "index.mdx");
		let frontmatter;
		try {
			frontmatter = readFrontmatter(filePath);
		} catch (error) {
			violations.push({ slug, errors: [`파일을 읽지 못했습니다. ${error.message}`] });
			continue;
		}

		if (frontmatter.series) {
			seriesNames.add(frontmatter.series);
		}

		const errors = validatePostFrontmatter(frontmatter, slug);
		if (errors.length > 0) violations.push({ slug, errors });
	}

	return {
		violations,
		seriesNames
	};
}

function validateSeries(seriesNames) {
	const violations = [];
	const availableSeriesNames = new Set(
		readdirSync(SERIES_DIR, { withFileTypes: true })
			.filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
			.map((entry) => entry.name.replace(/\.md$/, ""))
	);

	for (const name of seriesNames) {
		const slug = `series/${name}`;
		if (!availableSeriesNames.has(name)) {
			violations.push({ slug, errors: [`${SERIES_DIR}/${name}.md 파일이 없습니다.`] });
			continue;
		}

		let frontmatter;
		try {
			frontmatter = readFrontmatter(join(SERIES_DIR, `${name}.md`));
		} catch (error) {
			violations.push({ slug, errors: [`파일을 읽지 못했습니다. ${error.message}`] });
			continue;
		}

		const errors = validateSeriesFrontmatter(frontmatter);
		if (errors.length > 0) {
			violations.push({ slug, errors });
		}
	}

	return violations;
}

function reportViolations(violations) {
	console.error("\n[validate-seo] FAIL: 검색용 제목과 설명, 주소를 확인하세요.\n");
	for (const violation of violations) {
		console.error(`  ${violation.slug}:`);
		for (const error of violation.errors) console.error(`    - ${error}`);
	}
	console.error(
		`\n총 ${violations.length}개 항목 위반. .agents/rules/seo.md 기준 (description ${DESCRIPTION_MIN_LENGTH}~${DESCRIPTION_MAX_LENGTH}자, title ${TITLE_MAX_LENGTH}자 이하).\n`
	);
}

function validateSeo() {
	const slugs = listSlugs(POSTS_DIR).sort();
	const { violations, seriesNames } = validatePosts(slugs);
	violations.push(...validateSeries(seriesNames));

	if (violations.length > 0) {
		reportViolations(violations);
		process.exitCode = 1;
		return;
	}

	console.log(`[validate-seo] PASS: 포스트 ${slugs.length}개, 시리즈 ${seriesNames.size}개 검증 통과`);
}

if (import.meta.main) {
	validateSeo();
}
