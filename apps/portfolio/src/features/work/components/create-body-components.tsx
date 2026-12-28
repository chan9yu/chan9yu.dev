import type { MDXComponents } from "mdx/types";
import type { PropsWithChildren } from "react";

import { DocSection } from "../../../shared/components/doc/doc-section";
import { Figure } from "../../../shared/components/doc/figure";
import { Gallery } from "../../../shared/components/doc/gallery";
import { toSectionAnchorId } from "../utils/section-anchor";
import { BulletItem } from "./bullet-item";
import { BulletList } from "./bullet-list";
import { Callout } from "./callout";
import { CompareFigure } from "./compare-figure";
import { Demos } from "./demos";
import { OptionTable } from "./option-table";
import { ResultTable } from "./result-table";
import { TransferFigure } from "./transfer-figure";
import { Video } from "./video";

type SectionProps = PropsWithChildren<{
	id: string;
	title: string;
}>;

export function createBodyComponents(idPrefix: string): MDXComponents {
	return {
		Section: function Section({ id, title, children }: SectionProps) {
			return (
				<DocSection id={toSectionAnchorId(idPrefix, id)} title={title}>
					{children}
				</DocSection>
			);
		},
		Callout,
		CompareFigure,
		Demos,
		Figure,
		Gallery,
		Video,
		h3: (props) => <h3 {...props} className="pt-4 type-body-strong" />,
		a: (props) => {
			const isExternal = props.href !== undefined && /^https?:\/\//i.test(props.href);
			return (
				<a
					{...props}
					className="wrap-anywhere underline underline-offset-4 focus-visible:control-focus"
					target={isExternal ? "_blank" : undefined}
					rel={isExternal ? "noreferrer" : undefined}
				/>
			);
		},
		pre: (props) => (
			<pre
				{...props}
				tabIndex={0}
				className="overflow-x-auto rounded-12 bg-bg-subtle p-4 text-small-md focus-visible:control-focus"
			/>
		),
		code: (props) => <code {...props} className="rounded-6 bg-bg-subtle px-1 font-mono text-small-md wrap-anywhere" />,
		TransferFigure,
		OptionTable,
		ResultTable,
		ul: BulletList,
		li: BulletItem
	};
}
