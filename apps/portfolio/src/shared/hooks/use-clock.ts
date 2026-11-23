import { useMemo, useSyncExternalStore } from "react";

const MINUTE_MS = 60_000;

function subscribe(onMinuteChange: () => void) {
	let timer: number;

	const waitForNextMinute = () => {
		timer = window.setTimeout(
			() => {
				onMinuteChange();
				waitForNextMinute();
			},
			MINUTE_MS - (Date.now() % MINUTE_MS)
		);
	};

	waitForNextMinute();

	return () => {
		window.clearTimeout(timer);
	};
}

function getMinute() {
	return Math.floor(Date.now() / MINUTE_MS);
}

export function useClock() {
	const minute = useSyncExternalStore(subscribe, getMinute);
	const now = useMemo(() => new Date(minute * MINUTE_MS), [minute]);

	return { now };
}
