import { cn } from "@dev-blog/ui";
import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router";

export interface BackTarget {
	to: string;
	label: string;
}

type NavigationBarProps = {
	back?: BackTarget;
	searchPath?: string;
};

export function NavigationBar({ back, searchPath }: NavigationBarProps) {
	return (
		<div className="flex h-11 items-center justify-between pr-3 pl-2">
			{back && (
				<Link
					to={back.to}
					className={cn(
						"flex h-9 items-center gap-0.5 pr-2.5 pl-1.5",
						"rounded-10 text-small-md text-accent-default",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					<ArrowLeft aria-hidden size={18} nonScalingStroke />
					{back.label}
				</Link>
			)}
			{searchPath && (
				<Link
					to={searchPath}
					aria-label="검색"
					className={cn(
						"ml-auto grid size-9 place-items-center",
						"rounded-10 text-accent-default",
						"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
					)}
				>
					<Search aria-hidden size={18} nonScalingStroke />
				</Link>
			)}
		</div>
	);
}
