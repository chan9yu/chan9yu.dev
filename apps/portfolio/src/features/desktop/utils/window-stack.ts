import type { WindowAction, WindowEntry, WindowPhase, WindowSeed } from "../types/window";

type WindowStack = readonly WindowEntry[];

const HIDDEN_PHASES: readonly WindowPhase[] = ["closing", "minimizing", "minimized"];

export function isWindowVisible(entry: WindowEntry) {
	return !HIDDEN_PHASES.includes(entry.phase);
}

function bringToFront(stack: WindowStack, entry: WindowEntry): WindowStack {
	if (stack.at(-1) === entry) {
		return stack;
	}

	return [...stack.filter((candidate) => candidate.key !== entry.key), entry];
}

export function requireWindow(stack: WindowStack, key: string) {
	const entry = stack.find((candidate) => candidate.key === key);
	if (entry === undefined) {
		throw new Error(`창 ${key}이 열린 창 목록에 없다`);
	}

	return entry;
}

function updateWindow(stack: WindowStack, key: string, change: Partial<WindowEntry>) {
	return stack.map((entry) => (entry.key === key ? { ...entry, ...change } : entry));
}

function openWindow(stack: WindowStack, seed: WindowSeed, phase: WindowPhase) {
	const existing = stack.find((entry) => entry.key === seed.key);
	if (existing === undefined || existing.phase === "closing") {
		return bringToFront(stack, { ...seed, isMaximized: false, phase, dockPoint: null });
	}

	const { search, hash } = seed;
	const isVisible = isWindowVisible(existing);
	if (isVisible && existing.search === search && existing.hash === hash) {
		return bringToFront(stack, existing);
	}

	return bringToFront(stack, {
		...existing,
		search,
		hash,
		phase: isVisible ? existing.phase : "restoring"
	});
}

export function windowReducer(stack: WindowStack, action: WindowAction): WindowStack {
	switch (action.type) {
		case "open":
			return openWindow(stack, action.seed, action.phase);
		case "focus":
			return bringToFront(stack, requireWindow(stack, action.key));
		case "close":
			return action.isAnimated
				? updateWindow(stack, action.key, { phase: "closing" })
				: stack.filter((entry) => entry.key !== action.key);
		case "remove":
			return stack.filter((entry) => entry.key !== action.key);
		case "minimize":
			return updateWindow(stack, action.key, {
				phase: action.isAnimated ? "minimizing" : "minimized",
				dockPoint: action.dockPoint
			});
		case "settle": {
			const { phase } = requireWindow(stack, action.key);
			return updateWindow(stack, action.key, {
				phase: phase === "minimizing" ? "minimized" : "open"
			});
		}
		case "toggleMaximize":
			return updateWindow(stack, action.key, {
				isMaximized: !requireWindow(stack, action.key).isMaximized
			});
		case "move": {
			const { rect } = requireWindow(stack, action.key);
			return updateWindow(stack, action.key, {
				rect: {
					...rect,
					...action.point
				}
			});
		}
		case "replaceAddress":
			return updateWindow(stack, action.key, {
				search: action.search,
				hash: action.hash
			});
	}
}
