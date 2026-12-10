import { ThemeButton } from "../../../shared/components/shell/theme-button";
import { useClock } from "../../../shared/hooks/use-clock";
import { formatTime } from "../../../shared/lib/time";

export function StatusBar() {
	const { now } = useClock();

	return (
		<div className="box-content flex h-12.5 items-center justify-between px-6 pt-safe-area">
			<time aria-hidden dateTime={now.toISOString()} className="text-small-strong text-desktop-text">
				{formatTime(now)}
			</time>
			<ThemeButton className="rounded-10 text-desktop-text" />
		</div>
	);
}
