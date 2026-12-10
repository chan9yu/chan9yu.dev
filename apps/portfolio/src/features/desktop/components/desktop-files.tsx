import { cn } from "@dev-blog/ui";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { Launcher } from "../../../shared/types/layout";
import type { OpenWindowHandler } from "./launch-control";
import { LaunchControl } from "./launch-control";

type DesktopFilesProps = {
	files: readonly Launcher[];
	toRouteHref: (to: string) => string;
	onOpenWindow: OpenWindowHandler;
};

export function DesktopFiles({ files, toRouteHref, onOpenWindow }: DesktopFilesProps) {
	return (
		<ul aria-label="바탕화면 파일" className="pointer-events-auto absolute top-15 right-4 flex flex-col gap-1">
			{files.map((file) => (
				<li key={file.label}>
					<LaunchControl
						target={file.target}
						toRouteHref={toRouteHref}
						onOpenWindow={onOpenWindow}
						className={cn(
							"group flex h-26.5 w-26 flex-col items-center gap-1.5",
							"cursor-pointer outline-none disabled:cursor-default"
						)}
					>
						<span
							data-file-icon={file.target.kind === "route" ? file.target.to : undefined}
							className={cn(
								"flex rounded-12 group-focus-visible:outline-2",
								"group-focus-visible:outline-offset-2 group-focus-visible:outline-focus-ring"
							)}
						>
							<AppIcon name={file.icon} size={64} />
						</span>
						<span
							className={cn(
								"rounded-6 px-1.5 py-px text-center text-caption-md text-desktop-text",
								file.target.kind !== "unavailable" && "group-hover:bg-bg-default"
							)}
						>
							{file.label}
						</span>
					</LaunchControl>
				</li>
			))}
		</ul>
	);
}
