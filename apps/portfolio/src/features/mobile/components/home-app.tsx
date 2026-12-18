import { cn } from "@dev-blog/ui";

import { AppIcon } from "../../../shared/components/shell/app-icon";
import type { Launcher } from "../../../shared/types/layout";
import { LaunchLink } from "./launch-link";

type HomeAppProps = {
	app: Launcher;
	iconSize: 60 | 64;
};

export function HomeApp({ app, iconSize }: HomeAppProps) {
	return (
		<LaunchLink
			launch={app.target}
			className={cn("flex flex-col items-center gap-1.5 justify-self-center", "rounded-12 focus-visible:control-focus")}
		>
			<AppIcon name={app.icon} size={iconSize} />
			<span className="text-caption-md whitespace-nowrap text-desktop-text">{app.label}</span>
		</LaunchLink>
	);
}
