import { Box, Code, Gauge, Star, User } from "lucide-react";
import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { useId, useMemo } from "react";

import { Callout } from "../../../shared/components/doc/callout";
import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { DocSection } from "../../../shared/components/doc/doc-section";
import { DocTable } from "../../../shared/components/doc/doc-table";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { Property, PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import type { Project } from "../content/projects";
import { PROJECTS, toProjectDocTitle } from "../content/projects";
import { useScrollToHashSection } from "../hooks/use-scroll-to-hash-section";
import { toSectionAnchorId } from "../utils/section-anchor";
import { DocNeighbors } from "./doc-neighbors";
import { DocOutline } from "./outlined-sections";
import { ProductTag } from "./product-tag";
import { ResultTable } from "./result-table";
import { TransferFigure } from "./transfer-figure";

interface OptionRow {
	method: string;
	result: string;
	verdict: "제외" | "선택";
}

type OptionTableProps = {
	rows: readonly OptionRow[];
};

function OptionTable({ rows }: OptionTableProps) {
	return (
		<DocTable
			columns={["방법", "결과", "판단"]}
			rows={rows.map((row) => [
				<span className="text-small-strong">{row.method}</span>,
				<span className="text-text-secondary">{row.result}</span>,
				<Tag tone={row.verdict === "선택" ? "accent" : "gray"}>{row.verdict}</Tag>
			])}
		/>
	);
}

type BulletListProps = {
	children?: ReactNode;
};

function BulletList({ children }: BulletListProps) {
	return <ul className="flex flex-col gap-2.5">{children}</ul>;
}

type BulletItemProps = {
	children?: ReactNode;
};

function BulletItem({ children }: BulletItemProps) {
	return (
		<li className="flex gap-2">
			<span aria-hidden className="flex h-7 w-5 shrink-0 items-center justify-center">
				<span className="size-1.25 rounded-full bg-text-primary" />
			</span>
			<span className="min-w-0 flex-1">{children}</span>
		</li>
	);
}

type SectionProps = {
	id: string;
	title: string;
	children?: ReactNode;
};

function createBodyComponents(idPrefix: string): MDXComponents {
	return {
		Section: ({ id, title, children }: SectionProps) => (
			<DocSection id={toSectionAnchorId(idPrefix, id)} title={title}>
				{children}
			</DocSection>
		),
		TransferFigure,
		OptionTable,
		ResultTable,
		ul: BulletList,
		li: BulletItem
	};
}

type DocPropertiesProps = {
	project: Project;
};

function DocProperties({ project }: DocPropertiesProps) {
	const { writeup } = project;

	if (writeup === undefined) {
		return (
			<PropertyList>
				<Property icon={Box} name="제품">
					<ProductTag slug={project.product} />
				</Property>
				<Property icon={Gauge} name="결과">
					{project.result}
				</Property>
				{project.featured && (
					<Property icon={Star} name="대표">
						<Star
							aria-hidden
							className="fill-accent-default text-accent-default"
							size={15}
							nonScalingStroke
							strokeWidth={1.6}
						/>
						<span className="sr-only">대표 프로젝트</span>
					</Property>
				)}
			</PropertyList>
		);
	}

	return (
		<PropertyList>
			<Property icon={Box} name="제품">
				<ProductTag slug={project.product} />
				{writeup.productDetail}
			</Property>
			<Property icon={User} name="역할">
				{writeup.role}
			</Property>
			<Property icon={Code} name="기술">
				{writeup.stack.map((skill) => (
					<Tag key={skill} tone="gray">
						{skill}
					</Tag>
				))}
			</Property>
			<Property icon={Gauge} name="측정">
				{writeup.measures.map((measure) => (
					<Tag key={measure} tone="gray">
						{measure}
					</Tag>
				))}
			</Property>
		</PropertyList>
	);
}

type ProjectDocPageProps = {
	project: Project;
};

export function ProjectDocPage({ project }: ProjectDocPageProps) {
	const idPrefix = useId();
	const bodyComponents = useMemo(() => createBodyComponents(idPrefix), [idPrefix]);
	const index = PROJECTS.indexOf(project);
	useScrollToHashSection(idPrefix, project.sections);

	return (
		<DocFrame
			measure="wide"
			aside={project.sections.length > 0 && <DocOutline idPrefix={idPrefix} sections={project.sections} />}
		>
			<PageHeader
				icon="doc"
				title={toProjectDocTitle(project)}
				summary={project.writeup && <Callout>{project.writeup.summary}</Callout>}
			>
				<DocProperties project={project} />
			</PageHeader>
			<project.Body components={bodyComponents} />
			<DocNeighbors previous={PROJECTS[index - 1]} next={PROJECTS[index + 1]} />
		</DocFrame>
	);
}
