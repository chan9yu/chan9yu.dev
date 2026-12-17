import type { PropsWithChildren, ReactNode } from "react";

import { usePresentation } from "../../hooks/use-presentation";
import type { AppIconName } from "../../types/app";
import { AppIcon } from "../shell/app-icon";

type PageHeaderProps = PropsWithChildren<{
	icon: AppIconName;
	title: string;
	summary?: ReactNode;
}>;

export function PageHeader({ icon, title, summary, children }: PageHeaderProps) {
	const presentation = usePresentation();

	if (presentation === "screen") {
		return (
			<header className="flex flex-col rounded-24 bg-bg-default p-5">
				<div className="flex flex-col gap-3">
					<AppIcon name={icon} size={40} />
					<h1 className="type-h1-sm text-text-primary">{title}</h1>
				</div>
				{children}
				{summary && <div className="pt-4">{summary}</div>}
			</header>
		);
	}

	return (
		<>
			<header className="flex flex-col">
				<div className="flex flex-col gap-3">
					<AppIcon name={icon} size={48} />
					<h1 className="text-h1-md text-text-primary">{title}</h1>
				</div>
				{children}
			</header>
			{summary && (
				<>
					<hr className="mt-3.5 mb-5 border-border-subtle" />
					{summary}
				</>
			)}
		</>
	);
}
