"use client";

import { cn } from "@dev-blog/ui";

import { useGiscus } from "../hooks/use-giscus";

type CommentsSectionProps = {
	slug: string;
	isPrivate: boolean;
};

export function CommentsSection({ slug, isPrivate }: CommentsSectionProps) {
	const { containerRef, isConfigured, shouldLoad } = useGiscus(slug, isPrivate);

	if (isPrivate) {
		return null;
	}

	return (
		<section
			ref={containerRef}
			aria-labelledby="comments-title"
			className="mt-16 border-t border-border-subtle pt-8"
			data-post-slug={slug}
		>
			<h2 id="comments-title" className="mb-6 text-h3-md text-text-primary">
				댓글
			</h2>

			{!isConfigured && (
				<div
					role="status"
					className={cn(
						"flex min-h-32 items-center justify-center p-6",
						"rounded-12 bg-bg-muted",
						"text-center text-small-md text-text-secondary"
					)}
				>
					Giscus 값 설정 후 댓글이 활성화됩니다.
				</div>
			)}

			{isConfigured && !shouldLoad && (
				<div
					role="status"
					aria-live="polite"
					className={cn(
						"flex min-h-32 items-center justify-center p-6",
						"rounded-12 bg-bg-muted",
						"text-center text-small-md text-text-secondary"
					)}
				>
					스크롤하면 댓글이 로드됩니다.
				</div>
			)}
		</section>
	);
}
