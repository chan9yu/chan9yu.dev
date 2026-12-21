const TAG_PARAM = "tag";

export function getActiveTag() {
	return new URLSearchParams(window.location.search).get(TAG_PARAM);
}

export function pushActiveTag(tag: string | null) {
	const url = tag === null ? "/posts" : `/posts?${TAG_PARAM}=${encodeURIComponent(tag)}`;
	window.history.pushState(null, "", url);
}
