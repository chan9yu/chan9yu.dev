import { ArrowUpRight, Clock } from "lucide-react";

import { TagChip } from "@/shared/components/tag-chip";
import { isExternalPost } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

import { MAX_TAGS } from "../constants/post-meta-row";

type PostMetaRowProps = {
	post: ListedPost;
};

export function PostMetaRow({ post }: PostMetaRowProps) {
	const visible = post.tags.slice(0, MAX_TAGS);
	const hidden = post.tags.length - visible.length;
	const host = isExternalPost(post) ? new URL(post.url).hostname : null;

	return (
		<div className="flex items-center gap-1.5 text-caption-md text-text-tertiary">
			<div className="flex min-w-0 items-center gap-1.5">
				{visible.map((tag) => (
					<TagChip key={tag} tag={tag} href={null} />
				))}
				{hidden > 0 && (
					<span className="shrink-0 tabular-nums">
						<span className="sr-only">태그 {hidden}개 더</span>
						<span aria-hidden>+{hidden}</span>
					</span>
				)}
			</div>
			<span className="ml-auto inline-flex shrink-0 items-center gap-1 whitespace-nowrap tabular-nums">
				{isExternalPost(post) ? (
					<>
						<ArrowUpRight className="size-3" aria-hidden />
						<span className="sr-only">{host}에서 새 창으로 읽기</span>
						<span aria-hidden>{host}</span>
					</>
				) : (
					<>
						<Clock className="size-3" aria-hidden />
						<span className="sr-only">읽는 시간 {post.readingTimeMinutes}분</span>
						<span aria-hidden>{post.readingTimeMinutes}분</span>
					</>
				)}
			</span>
		</div>
	);
}
