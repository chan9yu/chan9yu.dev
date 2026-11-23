import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

type PageLinkProps = {
	to: string;
	children: ReactNode;
};

export function PageLink({ to, children }: PageLinkProps) {
	return (
		<Link
			to={to}
			className="rounded-8 text-label-md text-text-primary focus-visible:outline-focus-ring flex h-9 items-center gap-2 p-2 focus-visible:outline-2 focus-visible:outline-offset-2"
		>
			<FileText aria-hidden className="text-text-tertiary shrink-0" size={16} nonScalingStroke strokeWidth={1.6} />
			<span className="min-w-0 flex-1 truncate">{children}</span>
		</Link>
	);
}
