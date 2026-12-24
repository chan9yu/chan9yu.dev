import { cn } from "@dev-blog/ui";
import type { ReactNode } from "react";

type EmptyStateProps = { title: string; description?: string; action?: ReactNode };

export function EmptyState({ title, description, action }: EmptyStateProps) {
	return (
		<div
			role="status"
			className={cn(
				"flex flex-col items-center gap-2 px-6 py-12",
				"rounded-16 border border-border-default text-center"
			)}
		>
			<p className="text-body-strong text-text-primary">{title}</p>
			{description && <p className="text-small-md text-text-secondary">{description}</p>}
			{action && <div className="mt-1">{action}</div>}
		</div>
	);
}
