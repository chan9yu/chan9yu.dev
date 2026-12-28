import { Button, cn } from "@chan9yu/ui";
import type { ReactNode } from "react";

import blogFavicon from "../../../shared/assets/images/blog-favicon.png";
import { profile } from "../../../shared/lib/profile";
import { resumeUrl } from "../../../shared/lib/resume";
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
				"flex size-full flex-col rounded-widget",
				"bg-linear-to-br from-desktop-widget-readme-from from-8%",
				"to-desktop-widget-readme-to to-92% break-keep",
				isLarge ? "px-5.5 py-5" : "justify-between px-4 py-3.5"
			)}
		>
			<div className="flex items-center gap-2">
				<img src={blogFavicon} alt="" className="size-5.5 rounded-6" />
				<span className="text-caption-md text-text-secondary">{`${profile.position} ${profile.name}`}</span>
			</div>
			<p className={cn("text-text-primary", isLarge ? "pt-3 text-h3-sm" : "type-body-strong")}>
				{readme.headline.join(" ")}
			</p>
			{isLarge && <ReadmeLead className="pt-2 text-small-md text-text-secondary" />}
			<div className={cn("flex items-center gap-2", isLarge && "py-4")}>
				<Button as="a" href={`mailto:${profile.email}`} kind="filled" size="sm">
					메일 보내기
				</Button>
				{resumeUrl && (
					<Button as="a" href={resumeUrl} target="_blank" rel="noreferrer" kind="tinted" size="sm">
						이력서 PDF
					</Button>
				)}
			</div>
			{isLarge && <div className="mt-auto border-t border-border-subtle pt-2">{projects}</div>}
		</div>
	);
}
