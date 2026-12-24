import type { ReactNode } from "react";

import { Breadcrumb } from "./breadcrumb";

type DetailHeaderProps = {
	parent: { label: string; href: string };
	title: string;
	description?: string | null;
	meta: ReactNode;
};

export function DetailHeader({ parent, title, description, meta }: DetailHeaderProps) {
	return (
		<header className="mb-12 flex flex-col gap-6 border-b border-border-default pb-7">
			<Breadcrumb items={[parent, { label: title }]} />
			<div className="flex flex-col gap-4">
				<h1 className="text-h2-sm text-balance break-keep text-text-primary">{title}</h1>
				{description && <p className="text-lead-sm break-keep text-text-secondary">{description}</p>}
				<div className="flex flex-wrap items-center gap-4 text-caption-md text-text-tertiary">{meta}</div>
			</div>
		</header>
	);
}
