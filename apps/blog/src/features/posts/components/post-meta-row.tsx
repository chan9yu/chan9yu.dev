import { ArrowUpRight, Clock } from "lucide-react";

import { TagChip } from "@/shared/components/tag-chip";
import { cn } from "@/shared/lib/cn";
import { isExternalPost } from "@/shared/lib/post-link";
import type { ListedPost } from "@/shared/types/post";

const MAX_TAGS = 2;

type PostMetaRowProps = {
	post: ListedPost;
	className?: string;
};

export function PostMetaRow({ post, className }: PostMetaRowProps) {
	const visible = post.tags.slice(0, MAX_TAGS);
	const hidden = post.tags.length - visible.length;

	return (
		<div className={cn("flex items-center gap-2", className)}>
			<div className="flex min-w-0 items-center gap-1.5">
				{visible.map((tag) => (
					<TagChip key={tag} tag={tag} size="sm" href={null} className="min-w-0" />
				))}
				{hidden > 0 && (
					<span className="text-muted-foreground text-chip inline-flex h-6 shrink-0 items-center tabular-nums">
						<span className="sr-only">태그 {hidden}개 더</span>
						<span aria-hidden>+{hidden}</span>
					</span>
				)}
			</div>
			<span className="text-muted-foreground text-chip ml-auto inline-flex shrink-0 items-center gap-1 whitespace-nowrap tabular-nums">
				{isExternalPost(post) ? <ExternalSource url={post.url} /> : <ReadingTime minutes={post.readingTimeMinutes} />}
			</span>
		</div>
	);
}

type ReadingTimeProps = {
	minutes: number;
};

function ReadingTime({ minutes }: ReadingTimeProps) {
	return (
		<>
			<Clock className="size-3" aria-hidden />
			<span className="sr-only">읽는 시간 {minutes}분</span>
			<span aria-hidden>{minutes}분</span>
		</>
	);
}

type ExternalSourceProps = {
	url: string;
};

function ExternalSource({ url }: ExternalSourceProps) {
	const host = new URL(url).hostname;

	return (
		<>
			<ArrowUpRight className="size-3" aria-hidden />
			<span className="sr-only">{host}에서 새 창으로 읽기</span>
			<span aria-hidden>{host}</span>
		</>
	);
}
