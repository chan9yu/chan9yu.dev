import { notFound } from "next/navigation";

import { PostList } from "@/features/posts/components/post-list";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { resolvePostThumbnails } from "@/features/posts/server/resolve-thumbnail";
import { findPostsByTag } from "@/features/tags/server/find-posts-by-tag";
import { getAllTags } from "@/features/tags/utils/get-all-tags";
import { buildTagDescription } from "@/features/tags/utils/tag-description";
import { Container } from "@/shared/components/container";
import { DetailHeader } from "@/shared/components/detail-header";
import { getSiteUrl, SITE_METADATA } from "@/shared/config/site";
import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import { buildMetadata, NOT_FOUND_METADATA } from "@/shared/seo/build-metadata";
import { buildBreadcrumbJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";
import { TAG_INDEX_MIN_POSTS } from "@/shared/types/tag";

type TagDetailPageProps = PageProps<"/tags/[tag]">;

export const dynamicParams = false;

export async function generateStaticParams() {
	return getAllTags(getListedPosts()).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagDetailPageProps) {
	const { tag } = await params;
	const decoded = decodeURIComponent(tag);
	if (!decoded) {
		return NOT_FOUND_METADATA;
	}

	const matched = findPostsByTag(getListedPosts(), decoded);
	const latest = matched[0];
	if (!latest) {
		return NOT_FOUND_METADATA;
	}

	const display = formatLocalizedSlug(decoded);
	const isThin = matched.length < TAG_INDEX_MIN_POSTS;

	return buildMetadata({
		title: `${display} 관련 글`,
		description: buildTagDescription(display, matched.length, latest.title),
		path: `/tags/${encodeURIComponent(decoded)}`,
		isIndexBlocked: isThin,
		follow: isThin
	});
}

export default async function TagDetailPage({ params }: TagDetailPageProps) {
	const { tag } = await params;

	const decoded = decodeURIComponent(tag);
	if (!decoded) notFound();

	const filtered = resolvePostThumbnails(findPostsByTag(getListedPosts(), decoded));
	if (filtered.length === 0) {
		notFound();
	}

	const display = formatLocalizedSlug(decoded);
	const breadcrumbLd = buildBreadcrumbJsonLd({
		siteUrl: getSiteUrl(),
		items: [
			{ name: SITE_METADATA.name, path: "/" },
			{ name: "태그", path: "/tags" },
			{ name: `#${display}`, path: `/tags/${encodeURIComponent(decoded)}` }
		]
	});

	return (
		<>
			<JsonLdScript id="tag-breadcrumb-json-ld" data={breadcrumbLd} />
			<Container>
				<div className="pt-10 pb-8 w420:pt-16 lg:pb-10 short:pt-6">
					<DetailHeader
						parent={{ label: "태그", href: "/tags" }}
						title={`#${display}`}
						meta={<span>총 {filtered.length}개의 글</span>}
					/>

					<PostList posts={filtered} />
				</div>
			</Container>
		</>
	);
}
