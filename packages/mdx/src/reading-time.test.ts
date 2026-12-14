import { describe, expect, it } from "vitest";

import { getReadingTimeMinutes } from "./reading-time.ts";

describe("getReadingTimeMinutes", () => {
	it("500자는 1분이고 501자는 올림해서 2분이다", () => {
		expect(getReadingTimeMinutes("가".repeat(500))).toBe(1);
		expect(getReadingTimeMinutes("가".repeat(501))).toBe(2);
	});

	it("빈 글도 1분이다", () => {
		expect(getReadingTimeMinutes("")).toBe(1);
	});

	it("물결표로 감싼 코드 블록은 세지 않는다", () => {
		const body = `본문\n~~~ts\n${"나".repeat(1000)}\n~~~`;

		expect(getReadingTimeMinutes(body)).toBe(1);
	});

	it("코드 블록과 이미지는 세지 않는다", () => {
		const prose = "가".repeat(500);
		const withCode = `${prose}\n\`\`\`ts\n${"나".repeat(1000)}\n\`\`\`\n`;
		const withImage = `${prose}![대체 글](image.png)`;

		expect(getReadingTimeMinutes(withCode)).toBe(getReadingTimeMinutes(prose));
		expect(getReadingTimeMinutes(withImage)).toBe(getReadingTimeMinutes(prose));
	});
});
