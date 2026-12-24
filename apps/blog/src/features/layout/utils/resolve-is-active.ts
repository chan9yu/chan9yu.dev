export function resolveIsActive(pathname: string, target: string | null | undefined, isExact: boolean) {
	if (target === undefined || target === null) {
		return false;
	}

	if (isExact || target === "/") {
		return pathname === target;
	}

	return pathname === target || pathname.startsWith(`${target}/`);
}
