export function getControlCenter(target: EventTarget) {
	const control = target instanceof Element ? target.closest("a, button") : null;
	if (control === null) {
		return null;
	}

	const box = control.getBoundingClientRect();

	return {
		x: box.left + box.width / 2,
		y: box.top + box.height / 2
	};
}

function findDockIcon(dockKey: string | null) {
	return dockKey === null ? null : document.querySelector(`[data-dock-icon="${CSS.escape(dockKey)}"]`);
}

export function findWindowElement(key: string) {
	return document.querySelector<HTMLElement>(`[data-window-key="${CSS.escape(key)}"]`);
}

export function findLauncherControl(dockKey: string | null, path: string | null) {
	const dockIcon = findDockIcon(dockKey);
	const fileIcon = path === null ? null : document.querySelector(`[data-file-icon="${CSS.escape(path)}"]`);

	return (dockIcon ?? fileIcon)?.closest<HTMLElement>("a, button") ?? null;
}

export function getDockTarget(dockKey: string | null) {
	const dockIcon = findDockIcon(dockKey);
	const target = dockIcon ?? document.querySelector("[data-dock-panel]");
	if (target === null) {
		throw new Error("최소화할 창이 줄어들 독을 찾지 못했다");
	}

	const box = target.getBoundingClientRect();

	return {
		point: {
			x: box.left + box.width / 2,
			y: box.top + box.height / 2
		},
		control: dockIcon?.closest<HTMLElement>("a, button") ?? null
	};
}
