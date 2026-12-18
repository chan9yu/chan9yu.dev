import { useClock } from "../../../shared/hooks/use-clock";
import { formatDateTime } from "../../../shared/lib/time";

export function MenuClock() {
	const { now } = useClock();

	return (
		<time dateTime={now.toISOString()} className="px-1 text-caption-md text-desktop-text-dim">
			{formatDateTime(now)}
		</time>
	);
}
