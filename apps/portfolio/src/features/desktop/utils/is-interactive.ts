export function isInteractive(target: EventTarget) {
	return target instanceof Element && target.closest("button, a") !== null;
}
