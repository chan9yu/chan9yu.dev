import blogFavicon from "../assets/blog-favicon.png";
import { useClock } from "../hooks/use-clock";
import { formatDateTime } from "../utils/time";
import { ThemeButton } from "./theme-button";

export function MenuBar() {
	const { now } = useClock();

	return (
		<header className="desktop:flex hidden h-11 items-center justify-between pr-3 pl-4">
			<div className="flex h-10 items-center gap-2 pr-2">
				<img src={blogFavicon} alt="" className="rounded-6 size-5 border border-white/16" />
				<span className="text-label-md text-desktop-text font-bold">개발자 여찬규</span>
			</div>
			<div className="flex items-center gap-2">
				<ThemeButton />
				<time aria-hidden="true" dateTime={now.toISOString()} className="text-caption-md text-desktop-text-dim px-1">
					{formatDateTime(now)}
				</time>
			</div>
		</header>
	);
}
