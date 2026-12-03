import { notFound } from "next/navigation";
import { cache } from "react";

import { PostList } from "@/features/posts/components/post-list";
import { getListedPosts } from "@/features/posts/server/get-listed-posts";
import { resolvePostThumbnails } from "@/features/posts/server/resolve-thumbnail";
import { getAllTags } from "@/features/tags/utils/get-all-tags";
import { Breadcrumb } from "@/shared/components/breadcrumb";
import { Container } from "@/shared/components/container";
import { getSiteUrl, siteMetadata } from "@/shared/config/site";
import { formatLocalizedSlug } from "@/shared/lib/format/format-localized-slug";
import { getPostsByTag } from "@/shared/lib/tags/get-posts-by-tag";
import { buildMetadata, NOT_FOUND_METADATA } from "@/shared/seo/build-metadata";
import { buildBreadcrumbJsonLd } from "@/shared/seo/json-ld";
import { JsonLdScript } from "@/shared/seo/json-ld-script";
import { TAG_INDEX_MIN_POSTS } from "@/shared/types/tag";

type TagDetailPageProps = {
	params: Promise<{ tag: string }>;
};

const findPostsByTag = cache((decoded: string) => getPostsByTag(getListedPosts(), decoded));

const DESCRIPTION_MAX_LENGTH = 160;

function buildTagDescription(tag: string, count: number, latestTitle: string) {
	const description =
		count === 1
			? `${tag} 태그로 쓴 글은 “${latestTitle}”입니다.`
			: `“${latestTitle}” 등 ${tag} 관련 글 ${count}편을 최신순으로 모았습니다.`;
	return description.length <= DESCRIPTION_MAX_LENGTH ? description : `${tag} 관련 글 ${count}편입니다.`;
}

export const dynamicParams = false;

export async function generateStaticParams() {
	return getAllTags(getListedPosts()).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagDetailPageProps) {
	const { tag } = await params;
	const decoded = decodeURIComponent(tag);
	if (!decoded) return NOT_FOUND_METADATA;

	const matched = findPostsByTag(decoded);
	const latest = matched[0];
	if (!latest) return NOT_FOUND_METADATA;

	const display = formatLocalizedSlug(decoded);
	const isThin = matched.length < TAG_INDEX_MIN_POSTS;

	return buildMetadata({
		title: `${display} 관련 글`,
		description: buildTagDescription(display, matched.length, latest.title),
		path: `/tags/${encodeURIComponent(decoded)}`,
		noIndex: isThin,
		follow: isThin
	});
}

export default async function TagDetailPage({ params }: TagDetailPageProps) {
	const { tag } = await params;

	const decoded = decodeURIComponent(tag);
	if (!decoded) notFound();

	const filtered = resolvePostThumbnails(findPostsByTag(decoded));
	if (filtered.length === 0) {
		notFound();
	}

	const display = formatLocalizedSlug(decoded);
	const breadcrumbLd = buildBreadcrumbJsonLd({
		siteUrl: getSiteUrl(),
		items: [
			{ name: siteMetadata.name, path: "/" },
			{ name: "태그", path: "/tags" },
			{ name: `#${display}`, path: `/tags/${encodeURIComponent(decoded)}` }
		]
	});

	return (
		<>
			<JsonLdScript id="tag-breadcrumb-json-ld" data={breadcrumbLd} />
			<Container>
				<div className="short:pt-6 w420:pt-16 pt-10 pb-8 lg:pb-10">
					<header className="mb-12 space-y-6">
						<Breadcrumb items={[{ label: "태그", href: "/tags" }, { label: `#${display}` }]} />
						<div className="space-y-4">
							<h1 className="text-foreground tracking-heading text-2xl leading-tight font-bold text-balance break-keep">
								#{display}
							</h1>
							<p className="text-muted-foreground text-sm">총 {filtered.length}개의 글</p>
						</div>
						<hr className="border-border" />
					</header>

					<PostList posts={filtered} />
				</div>
			</Container>
		</>
	);
}
