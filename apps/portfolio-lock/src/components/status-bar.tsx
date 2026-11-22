import { useClock } from "../hooks/use-clock";
import { formatTime } from "../utils/time";
import { ThemeButton } from "./theme-button";

export function StatusBar() {
	const { now } = useClock();

	return (
		<header className="desktop:hidden flex h-12.5 items-center justify-between px-6">
			<time aria-hidden="true" dateTime={now.toISOString()} className="text-small-strong text-desktop-text">
				{formatTime(now)}
			</time>
			<ThemeButton />
		</header>
	);
}
