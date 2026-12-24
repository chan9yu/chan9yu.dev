import { SITE_HOSTNAME } from "@/shared/config/site";

export function truncate(input: string, max: number) {
	return input.length <= max ? input : `${input.slice(0, max - 1).trimEnd()}…`;
}

export function isAllowedThumbnailUrl(thumbnail: string, requestHostname: string) {
	try {
		const target = new URL(thumbnail);
		return target.protocol !== "https:" && target.protocol !== "http:"
			? false
			: target.hostname === requestHostname || target.hostname === SITE_HOSTNAME;
	} catch {
		return false;
	}
}
