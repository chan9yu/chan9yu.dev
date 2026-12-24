import { cn } from "@dev-blog/ui";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import type { SearchMoreLink } from "../types/search";

type EmptyResultProps = {
	title: string;
	moreLink: SearchMoreLink;
	isScreen: boolean;
};

export function EmptyResult({ title, moreLink, isScreen }: EmptyResultProps) {
	return (
		<div className={cn("flex flex-col", isScreen ? "rounded-24 bg-bg-default px-5 pt-4 pb-1" : "px-3 pt-4")}>
			<p className="text-small-strong text-text-primary">{title}</p>
			<p className="pt-1 text-small-md text-text-secondary">다른 말로 찾아보거나 작업 전체를 열어 보세요.</p>
			<div className="pt-2 pb-1">
				<Link
					to={moreLink.to}
					replace={!isScreen}
					className={cn(
						"inline-flex h-11 items-center gap-0.5 rounded-6",
						"text-label-lg text-text-primary focus-visible:control-focus"
					)}
				>
					{moreLink.label}
					<ChevronRight aria-hidden size={18} nonScalingStroke />
				</Link>
			</div>
		</div>
	);
}
