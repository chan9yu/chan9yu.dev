const CHARS_PER_MINUTE = 500;

const CODE_BLOCK = /(```|~~~)[\s\S]*?\1/g;
const MATH_BLOCK = /\$\$[\s\S]*?\$\$/g;
const INLINE_MATH = /\$[^$\n]+\$/g;
const IMAGE = /!\[.*?\]\(.*?\)/g;

export function getReadingTimeMinutes(body: string) {
	const prose = body.replace(CODE_BLOCK, "").replace(MATH_BLOCK, "").replace(INLINE_MATH, "").replace(IMAGE, "").trim();
	return Math.max(1, Math.ceil(prose.length / CHARS_PER_MINUTE));
}
