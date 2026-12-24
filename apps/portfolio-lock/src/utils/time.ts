const dateTimeFormat = new Intl.DateTimeFormat("ko-KR", {
	month: "long",
	day: "numeric",
	weekday: "short",
	hour: "numeric",
	minute: "2-digit"
});

const timeFormat = new Intl.DateTimeFormat("ko-KR", {
	hour: "numeric",
	minute: "2-digit"
});

const longDateFormat = new Intl.DateTimeFormat("ko-KR", {
	month: "long",
	day: "numeric",
	weekday: "long"
});

export function formatDateTime(date: Date) {
	return dateTimeFormat.format(date);
}

export function formatTime(date: Date) {
	return timeFormat.format(date);
}

export function formatLongDate(date: Date) {
	return longDateFormat.format(date);
}

export function formatHourMinute(date: Date) {
	return timeFormat
		.formatToParts(date)
		.filter((part) => part.type !== "dayPeriod")
		.map((part) => part.value)
		.join("")
		.trim();
}
