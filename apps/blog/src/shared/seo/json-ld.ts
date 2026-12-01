type WebSiteInput = {
	siteUrl: string;
	siteName: string;
	alternateName?: string;
	description: string;
	authorName: string;
};

type BlogPostingInput = {
	siteUrl: string;
	authorName: string;
	slug: string;
	title: string;
	description: string;
	date: string;
	modified?: string;
	tags: string[];
	image?: string | null;
};

type BreadcrumbItem = {
	name: string;
	path: string;
};

type BreadcrumbInput = {
	siteUrl: string;
	items: BreadcrumbItem[];
};

type ProfilePageInput = {
	siteUrl: string;
	name: string;
	alternateName: string;
	image: string;
	sameAs: string[];
};

function buildAuthor(siteUrl: string, name: string) {
	const url = `${siteUrl}/about`;
	return { "@type": "Person", "@id": `${url}#person`, name, url };
}

function toAbsolute(siteUrl: string, path: string) {
	if (path.startsWith("http://") || path.startsWith("https://")) return path;
	if (path.startsWith("/")) return `${siteUrl}${path}`;
	return `${siteUrl}/${path}`;
}

export function buildWebSiteJsonLd(input: WebSiteInput) {
	const hasAlternateName = Boolean(input.alternateName) && input.alternateName !== input.siteName;

	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		url: input.siteUrl,
		name: input.siteName,
		...(hasAlternateName ? { alternateName: input.alternateName } : {}),
		description: input.description,
		inLanguage: "ko-KR",
		author: buildAuthor(input.siteUrl, input.authorName)
	};
}

export function buildBlogPostingJsonLd(input: BlogPostingInput) {
	const url = `${input.siteUrl}/posts/${input.slug}`;
	const image = input.image
		? toAbsolute(input.siteUrl, input.image)
		: `${input.siteUrl}/og?title=${encodeURIComponent(input.title)}`;

	return {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: input.title,
		description: input.description,
		datePublished: input.date,
		...(input.modified && { dateModified: input.modified }),
		author: buildAuthor(input.siteUrl, input.authorName),
		keywords: input.tags.join(", "),
		inLanguage: "ko-KR",
		url,
		image: [image],
		mainEntityOfPage: { "@type": "WebPage", "@id": url }
	};
}

export function buildBreadcrumbJsonLd(input: BreadcrumbInput) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: input.items.map((item, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: item.name,
			item: toAbsolute(input.siteUrl, item.path)
		}))
	};
}

export function buildProfilePageJsonLd(input: ProfilePageInput) {
	const author = buildAuthor(input.siteUrl, input.name);
	return {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		url: author.url,
		inLanguage: "ko-KR",
		mainEntity: {
			...author,
			alternateName: input.alternateName,
			image: input.image,
			sameAs: input.sameAs
		}
	};
}
