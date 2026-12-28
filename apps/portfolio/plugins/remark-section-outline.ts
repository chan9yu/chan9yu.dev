type MdxJsxAttribute = {
	type: string;
	name?: string;
	value?: unknown;
};

type MdxFlowNode = {
	type: string;
	name?: string | null;
	attributes?: MdxJsxAttribute[];
};

type MdxFile = {
	path: string;
	fail: (reason: string) => never;
};

type SectionHeading = {
	id: string;
	title: string;
};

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
		key: {
			type: "Identifier",
			name: key
		},
		value: {
			type: "Literal",
			value
		}
	};
}

function toSectionsExport(sections: readonly SectionHeading[]) {
	const elements = sections.map((section) => ({
		type: "ObjectExpression",
		properties: [toStringProperty("id", section.id), toStringProperty("title", section.title)]
	}));

	const declarator = {
		type: "VariableDeclarator",
		id: {
			type: "Identifier",
			name: "sections"
		},
		init: {
			type: "ArrayExpression",
			elements
		}
	};

	const declaration = {
		type: "VariableDeclaration",
		kind: "const",
		declarations: [declarator]
	};

	const program = {
		type: "Program",
		sourceType: "module",
		body: [
			{
				type: "ExportNamedDeclaration",
				declaration,
				specifiers: [],
				source: null,
				attributes: []
			}
		]
	};

	return {
		type: "mdxjsEsm",
		value: "",
		data: {
			estree: program
		}
	};
}

export function remarkSectionOutline() {
	return (tree: { children: MdxFlowNode[] }, file: MdxFile) => {
		const sections = tree.children
			.filter((node) => node.type === "mdxJsxFlowElement" && node.name === "Section")
			.map((node) => ({
				id: readSectionAttribute(node, "id", file),
				title: readSectionAttribute(node, "title", file)
			}));

		const ids = sections.map((section) => section.id);
		for (const id of ids) {
			if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)) {
				file.fail(`<Section id="${id}">의 id는 영문 소문자로 시작하고 단어는 하이픈으로 잇는다`);
			}
		}
		const duplicate = ids.find((id, index) => ids.indexOf(id) !== index);
		if (duplicate !== undefined) {
			file.fail(`<Section id="${duplicate}">가 둘 이상이다`);
		}

		tree.children.push(toSectionsExport(sections));
	};
}
