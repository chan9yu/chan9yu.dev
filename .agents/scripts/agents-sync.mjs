#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const isCheckOnly = process.argv.includes("--check");

// 생성기가 통째로 갖는 폴더다. 원본에 없는 파일은 지운다
const OWNED = [".claude/rules", ".claude/skills", ".claude/agents", ".codex/agents"];
const RULES_BEGIN = "<!-- agents-sync:rules:begin -->";
const RULES_END = "<!-- agents-sync:rules:end -->";

function listFiles(dir) {
	const base = path.join(root, dir);

	if (!fs.existsSync(base)) {
		return [];
	}

	return fs
		.readdirSync(base, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name !== ".DS_Store")
		.map((entry) => path.relative(base, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
		.sort();
}

function readSource(file) {
	return fs.readFileSync(path.join(root, file));
}

function parseFrontmatter(text) {
	const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
	const data = {};

	if (!match) {
		return { data, body: text };
	}

	for (const line of match[1].split("\n")) {
		const field = /^([A-Za-z-]+):\s*(.+)$/.exec(line);

		if (field) {
			data[field[1]] = field[2].replace(/^(['"])(.*)\1$/, "$2");
		}
	}

	return { data, body: text.slice(match[0].length) };
}

function toToml(agent, body) {
	const text = body.trim().replaceAll("\\", "\\\\").replaceAll('"""', '\\"\\"\\"');

	return [
		`name = ${JSON.stringify(agent.name)}`,
		`description = ${JSON.stringify(agent.description)}`,
		`developer_instructions = """\n${text}\n"""`,
		""
	].join("\n");
}

const expected = new Map();
const problems = [];

for (const file of listFiles(".agents/rules")) {
	expected.set(`.claude/rules/${file}`, readSource(`.agents/rules/${file}`));
}

for (const file of listFiles(".agents/skills")) {
	expected.set(`.claude/skills/${file}`, readSource(`.agents/skills/${file}`));
}

for (const file of listFiles(".agents/agents")) {
	const source = readSource(`.agents/agents/${file}`);

	expected.set(`.claude/agents/${file}`, source);

	if (!file.endsWith(".md")) {
		continue;
	}

	const { data, body } = parseFrontmatter(source.toString("utf8"));

	if (!data.name || !data.description) {
		problems.push(`.agents/agents/${file}에 name과 description이 있어야 한다`);
		continue;
	}

	expected.set(`.codex/agents/${data.name}.toml`, Buffer.from(toToml(data, body)));
}

const rules = listFiles(".agents/rules")
	.filter((file) => file.endsWith(".md"))
	.map((file) => {
		const { data } = parseFrontmatter(readSource(`.agents/rules/${file}`).toString("utf8"));

		if (!data.description) {
			problems.push(`.agents/rules/${file}에 description이 있어야 한다`);
		}

		return `- \`${file}\`. ${data.description ?? ""}`;
	});

const guide = readSource("AGENTS.md").toString("utf8");
const begin = guide.indexOf(RULES_BEGIN);
const end = guide.indexOf(RULES_END);

if (begin === -1 || end === -1 || end < begin) {
	problems.push("AGENTS.md에 룰 목록을 넣을 표식이 없다");
} else {
	const list = [
		RULES_BEGIN,
		"",
		"<!-- 이 표식 사이는 .agents/scripts/agents-sync.mjs가 .agents/rules의 description에서 만든다. 손으로 고치지 않는다 -->",
		"",
		...rules,
		"",
		""
	].join("\n");

	expected.set("AGENTS.md", Buffer.from(guide.slice(0, begin) + list + guide.slice(end)));
}

if (problems.length > 0) {
	console.error(problems.join("\n"));
	process.exit(1);
}

const changed = [];

for (const [file, content] of expected) {
	const target = path.join(root, file);
	const same = fs.existsSync(target) && fs.readFileSync(target).equals(content);

	if (same) {
		continue;
	}

	changed.push(file);

	if (!isCheckOnly) {
		fs.mkdirSync(path.dirname(target), { recursive: true });
		fs.writeFileSync(target, content);
	}
}

for (const dir of OWNED) {
	for (const file of listFiles(dir)) {
		if (expected.has(`${dir}/${file}`)) {
			continue;
		}

		changed.push(`${dir}/${file}`);

		if (!isCheckOnly) {
			fs.rmSync(path.join(root, dir, file));
		}
	}
}

if (isCheckOnly && changed.length > 0) {
	console.error("원본과 생성물이 다르다. pnpm harness:sync를 돌리고 바뀐 파일을 같은 커밋에 넣는다");
	console.error(changed.map((file) => `  ${file}`).join("\n"));
	process.exit(1);
}

if (!isCheckOnly && changed.length > 0) {
	console.log(`하네스 생성물 ${changed.length}개를 맞췄다`);
}
