import { useClock } from "../hooks/useClock";
import { formatTime } from "../utils/time";
import { ThemeButton } from "./ThemeButton";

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
