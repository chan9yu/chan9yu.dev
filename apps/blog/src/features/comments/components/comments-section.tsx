"use client";

import { cn, useColorScheme } from "@dev-blog/ui";
import { useEffect, useEffectEvent, useRef, useState } from "react";

type CommentsSectionProps = {
	slug: string;
	isPrivate?: boolean;
};

const GISCUS_ORIGIN = "https://giscus.app";
const GISCUS_SCRIPT_SRC = `${GISCUS_ORIGIN}/client.js`;

function readGiscusConfig() {
	const repo = process.env.NEXT_PUBLIC_GISCUS_REPO;
	const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
	const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY;
	const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

	if (!repo || !repoId || !category || !categoryId) return null;
	if (!repo.includes("/")) return null;

	return { repo, repoId, category, categoryId };
}

export function CommentsSection({ slug, isPrivate = false }: CommentsSectionProps) {
	const containerRef = useRef<HTMLElement>(null);
	const [shouldLoad, setShouldLoad] = useState(false);
	const { colorScheme } = useColorScheme();
	const [config] = useState(readGiscusConfig);
	const getInitialTheme = useEffectEvent(() => colorScheme ?? "light");

	useEffect(() => {
		const container = containerRef.current;
		if (isPrivate || !container || !config) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					setShouldLoad(true);
					observer.disconnect();
				}
			},
			{ rootMargin: "200px" }
		);

		observer.observe(container);

		return () => {
			observer.disconnect();
		};
	}, [config, isPrivate]);

	useEffect(() => {
		if (!shouldLoad || !config) return;
		const container = containerRef.current;
		if (!container) return;

		const script = document.createElement("script");
		script.src = GISCUS_SCRIPT_SRC;
		script.async = true;
		script.crossOrigin = "anonymous";
		script.dataset.repo = config.repo;
		script.dataset.repoId = config.repoId;
		script.dataset.category = config.category;
		script.dataset.categoryId = config.categoryId;
		script.dataset.mapping = "specific";
		script.dataset.term = `posts/${slug}`;
		script.dataset.strict = "1";
		script.dataset.reactionsEnabled = "1";
		script.dataset.emitMetadata = "0";
		script.dataset.inputPosition = "bottom";
		script.dataset.theme = getInitialTheme();
		script.dataset.lang = "ko";
		script.dataset.loading = "lazy";

		container.appendChild(script);

		return () => {
			script.remove();
			container.querySelector("iframe.giscus-frame")?.remove();
		};
	}, [shouldLoad, slug, config]);

	useEffect(() => {
		if (!shouldLoad || !config) return;
		const iframe = containerRef.current?.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
		if (!iframe?.contentWindow) return;

		iframe.contentWindow.postMessage({ giscus: { setConfig: { theme: colorScheme ?? "light" } } }, GISCUS_ORIGIN);
	}, [colorScheme, shouldLoad, config]);

	if (isPrivate) return null;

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

			{!config && (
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

			{config && !shouldLoad && (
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
