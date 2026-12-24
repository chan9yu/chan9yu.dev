import blogFavicon from "../assets/blog-favicon.png";
import { useClock } from "../hooks/use-clock";
import { formatDateTime } from "../utils/time";
import { ThemeButton } from "./theme-button";

export function MenuBar() {
	const { now } = useClock();

	return (
		<header className="hidden h-11 items-center justify-between pr-3 pl-4 desktop:flex">
			<div className="flex h-10 items-center gap-2 pr-2">
				<img src={blogFavicon} alt="" className="size-5 rounded-6 border border-white/16" />
				<span className="text-label-md font-bold text-desktop-text">개발자 여찬규</span>
			</div>
			<div className="flex items-center gap-2">
				<ThemeButton />
				<time aria-hidden="true" dateTime={now.toISOString()} className="px-1 text-caption-md text-desktop-text-dim">
					{formatDateTime(now)}
				</time>
			</div>
		</header>
	);
}
