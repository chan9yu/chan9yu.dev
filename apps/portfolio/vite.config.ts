import { globSync } from "node:fs";
import { resolve } from "node:path";

import { remarkPlugins } from "@dev-blog/mdx/plugins";
import { colorSchemeScript } from "@dev-blog/ui/color-scheme";
import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import type { InlineConfig, Plugin } from "vite";
import { defineConfig, runnerImport } from "vite";

interface MdxJsxAttribute {
	type: string;
	name?: string;
	value?: unknown;
}

interface MdxFlowNode {
	type: string;
	name?: string | null;
	attributes?: MdxJsxAttribute[];
}

interface MdxFile {
	path: string;
	fail: (reason: string) => never;
}

interface SectionHeading {
	id: string;
	title: string;
}

function readSectionAttribute(node: MdxFlowNode, name: string, file: MdxFile) {
	const value = node.attributes?.find(
		(attribute) => attribute.type === "mdxJsxAttribute" && attribute.name === name
	)?.value;
	if (typeof value !== "string" || value === "") {
		file.fail(`<Section>에 ${name}을 글자로 적는다`);
	}

	return value;
}

function toStringProperty(key: string, value: string) {
	return {
		type: "Property",
		kind: "init",
		method: false,
		shorthand: false,
		computed: false,
		key: { type: "Identifier", name: key },
		value: { type: "Literal", value }
	};
}

function toSectionsExport(sections: readonly SectionHeading[]) {
	const elements = sections.map((section) => ({
		type: "ObjectExpression",
		properties: [toStringProperty("id", section.id), toStringProperty("title", section.title)]
	}));
	const declarator = {
		type: "VariableDeclarator",
		id: { type: "Identifier", name: "sections" },
		init: { type: "ArrayExpression", elements }
	};
	const declaration = { type: "VariableDeclaration", kind: "const", declarations: [declarator] };
	const program = {
		type: "Program",
		sourceType: "module",
		body: [{ type: "ExportNamedDeclaration", declaration, specifiers: [], source: null, attributes: [] }]
	};

	return {
		type: "mdxjsEsm",
		value: "",
		data: { estree: program }
	};
}

function remarkSectionOutline() {
	return (tree: { children: MdxFlowNode[] }, file: MdxFile) => {
		const sections = tree.children
			.filter((node) => node.type === "mdxJsxFlowElement" && node.name === "Section")
			.map((node) => ({
				id: readSectionAttribute(node, "id", file),
				title: readSectionAttribute(node, "title", file)
			}));

		const ids = sections.map((section) => section.id);
		const duplicate = ids.find((id, index) => ids.indexOf(id) !== index);
		if (duplicate !== undefined) {
			file.fail(`<Section id="${duplicate}">가 둘 이상이다`);
		}

		tree.children.push(toSectionsExport(sections));
	};
}

function createContentConfig() {
	return {
		resolve: {
			alias: { "@contents": resolve(import.meta.dirname, "../../contents") },
			dedupe: ["react"]
		},
		plugins: [
			{
				enforce: "pre",
				...mdx({
					remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, ...remarkPlugins, remarkSectionOutline]
				})
			}
		]
	} satisfies InlineConfig;
}

function injectColorSchemeScript(): Plugin {
	return {
		name: "color-scheme-script",
		transformIndexHtml: () => [{ tag: "script", children: colorSchemeScript, injectTo: "head" }]
	};
}

function verifyContent(): Plugin {
	return {
		name: "portfolio:verify-content",
		apply: "build",
		async buildStart() {
			// content 모듈의 frontmatter 검증은 브라우저에서 모듈을 읽을 때 돈다. 빌드 중에 Node에서 한 번 실행해 틀린 내용이면 빌드를 멈춘다
			for (const file of globSync("src/features/*/content/*.ts", { cwd: import.meta.dirname })) {
				await runnerImport(resolve(import.meta.dirname, file), createContentConfig());
			}
		}
	};
}

const contentConfig = createContentConfig();

export default defineConfig({
	base: "/portfolio/",
	resolve: contentConfig.resolve,
	plugins: [...contentConfig.plugins, react(), tailwindcss(), verifyContent(), injectColorSchemeScript()]
});
