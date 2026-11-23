import { Button, buttonStyles, cn } from "@dev-blog/ui";
import type { ReactNode } from "react";

import blogFavicon from "../../../shared/assets/images/blog-favicon.png";
import { profile } from "../../../shared/lib/profile";
import type { WidgetSize } from "../../../shared/types/layout";
import { readme } from "../content/readme";
import { ReadmeLead } from "./readme-lead";

type ReadmeWidgetProps = {
	size: WidgetSize;
	projects: ReactNode;
};

export function ReadmeWidget({ size, projects }: ReadmeWidgetProps) {
	const isLarge = size === "large";

	return (
		<div
			className={cn(
				"rounded-widget from-desktop-widget-readme-from to-desktop-widget-readme-to flex size-full flex-col bg-linear-to-br from-8% to-92% break-keep",
				isLarge ? "px-5.5 py-5" : "justify-between px-4 py-3.5"
			)}
		>
			<div className="flex items-center gap-2">
				<img src={blogFavicon} alt="" className="rounded-6 size-5.5" />
				<span className="text-caption-md text-text-secondary">{`개발자 ${profile.name}`}</span>
			</div>
			<p className={cn("text-text-primary", isLarge ? "text-h3-sm pt-3" : "type-body-strong")}>
				{readme.headline.join(" ")}
			</p>
			{isLarge && <ReadmeLead className="text-small-md text-text-secondary pt-2" />}
			<div className={cn("flex items-center gap-2", isLarge && "pt-4")}>
				<a href={`mailto:${profile.email}`} className={buttonStyles({ kind: "filled", size: "sm" })}>
					메일 보내기
				</a>
				<Button kind="tinted" size="sm" disabled className="disabled:opacity-100">
					이력서 PDF
				</Button>
			</div>
			{isLarge && <div className="border-border-subtle mt-auto border-t pt-2">{projects}</div>}
		</div>
	);
}
