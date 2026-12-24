import type { MDXComponents } from "mdx/types";
import type { PropsWithChildren } from "react";

import { DocSection } from "../../../shared/components/doc/doc-section";
import { toSectionAnchorId } from "../utils/section-anchor";
import { BulletItem } from "./bullet-item";
import { BulletList } from "./bullet-list";
import { OptionTable } from "./option-table";
import { ResultTable } from "./result-table";
import { TransferFigure } from "./transfer-figure";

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
		TransferFigure,
		OptionTable,
		ResultTable,
		ul: BulletList,
		li: BulletItem
	};
}
