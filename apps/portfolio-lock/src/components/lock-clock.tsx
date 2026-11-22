import { useClock } from "../hooks/use-clock";
import { formatHourMinute, formatLongDate } from "../utils/time";

export function LockClock() {
	const { now } = useClock();

	return (
		<div aria-hidden="true" className="desktop:hidden flex flex-col items-center gap-0.5 pt-9">
			<p className="text-small-md text-desktop-text-dim">{formatLongDate(now)}</p>
			<time dateTime={now.toISOString()} className="text-display-md text-desktop-text">
				{formatHourMinute(now)}
			</time>
		</div>
	);
}
