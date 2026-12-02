type ModifiablePost = {
	date: string;
	updated?: string;
};

export function latestModifiedAt(posts: ModifiablePost[]) {
	let latest: Date | undefined;

	for (const post of posts) {
		const modified = new Date(post.updated ?? post.date);
		if (!latest || modified > latest) {
			latest = modified;
		}
	}

	return latest;
}
