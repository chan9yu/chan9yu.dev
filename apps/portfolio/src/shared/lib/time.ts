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

export function formatDateTime(date: Date) {
	return dateTimeFormat.format(date);
}

export function formatTime(date: Date) {
	return timeFormat.format(date);
}
