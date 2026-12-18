import { cn } from "@dev-blog/ui";
import { FileText } from "lucide-react";
import type { PropsWithChildren } from "react";
import { Link } from "react-router";

type PageLinkProps = PropsWithChildren<{
	to: string;
}>;

export function PageLink({ to, children }: PageLinkProps) {
	return (
		<Link
			to={to}
			className={cn(
				"flex h-9 items-center gap-2 rounded-8 p-2",
				"text-label-md text-text-primary",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
			)}
		>
			<FileText aria-hidden className="shrink-0 text-text-tertiary" size={16} nonScalingStroke strokeWidth={1.6} />
			<span className="min-w-0 flex-1 truncate">{children}</span>
		</Link>
	);
}
