import type { PropsWithChildren } from "react";

import { SidebarTitle } from "@/shared/components/sidebar-title";

type SidebarSectionProps = PropsWithChildren<{
	title: string;
	titleId: string;
}>;

export function SidebarSection({ title, titleId, children }: SidebarSectionProps) {
	return (
		<section aria-labelledby={titleId} className="space-y-2.5 pb-6 last:pb-0">
			<SidebarTitle id={titleId}>
				<span lang="en">{title}</span>
			</SidebarTitle>
			{children}
		</section>
	);
}
