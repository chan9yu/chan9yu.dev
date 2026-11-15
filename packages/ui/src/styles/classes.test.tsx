import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { render } from "@testing-library/react";
import { compile } from "tailwindcss";
import { expect, test } from "vitest";

import { Button } from "../components/button/Button";
import type { ButtonKind, ButtonSize } from "../components/button/buttonStyles";
import type { InputSize } from "../components/input/Input";
import { Input } from "../components/input/Input";

const TAILWIND_DIR = path.dirname(createRequire(import.meta.filename).resolve("tailwindcss/package.json"));

const BUTTON_KINDS: ButtonKind[] = ["filled", "tinted", "gray", "plain"];
const SIZES: (ButtonSize & InputSize)[] = ["lg", "md", "sm"];
const MARKER_CLASSES = new Set(["peer"]);

async function loadStylesheet(id: string, base: string) {
	const filePath = id === "tailwindcss" ? path.join(TAILWIND_DIR, "index.css") : path.resolve(base, id);

	return {
		path: filePath,
		base: path.dirname(filePath),
		content: readFileSync(filePath, "utf8")
	};
}

function collectRenderedClasses() {
	const { container } = render(
		<>
			{BUTTON_KINDS.flatMap((kind) =>
				SIZES.map((size) => (
					<Button key={`${kind}-${size}`} kind={kind} size={size}>
						버튼
					</Button>
				))
			)}
			{SIZES.map((size) => (
				<Input
					key={size}
					size={size}
					aria-label="검색"
					leadingIcon={<svg />}
					shortcut="⌘K"
					submitLabel="확인"
					submitIcon={<svg />}
					invalid
					errorMessage="다시 입력해 주세요."
				/>
			))}
			<Input variant="inset" label="이름표" invalid errorMessage="다시 입력해 주세요." />
		</>
	);
	const classNames = Array.from(container.querySelectorAll("[class]"), (element) =>
		(element.getAttribute("class") ?? "").split(/\s+/)
	);

	return [...new Set(classNames.flat())].filter((className) => className && !MARKER_CLASSES.has(className)).sort();
}

test("컴포넌트가 쓰는 클래스가 모두 디자인 시스템 테마에서 CSS를 만든다", async () => {
	const compiler = await compile('@import "tailwindcss";\n@import "./index.css";', {
		base: import.meta.dirname,
		loadStylesheet
	});
	let outputLength = compiler.build([]).length;
	const classesWithoutCss: string[] = [];

	for (const className of collectRenderedClasses()) {
		const nextLength = compiler.build([className]).length;

		if (nextLength === outputLength) {
			classesWithoutCss.push(className);
		}

		outputLength = nextLength;
	}

	expect(classesWithoutCss).toEqual([]);
});
