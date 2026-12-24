import { SITE_HOSTNAME } from "@/shared/config/site";

const ABSOLUTE_URL_PATTERN = /^https?:\/\//i;
const SELF_HOSTNAMES = [SITE_HOSTNAME, `www.${SITE_HOSTNAME}`];

export function resolveInternalHref(href: string) {
	if (!ABSOLUTE_URL_PATTERN.test(href)) {
		return href;
	}

	const url = new URL(href);
	if (!SELF_HOSTNAMES.includes(url.hostname)) {
		return null;
	}

	return `${url.pathname}${url.search}${url.hash}`;
}
