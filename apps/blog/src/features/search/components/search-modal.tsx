"use client";

import { cn, Dialog, IconButton, Spinner } from "@dev-blog/ui";
import { Search, X } from "lucide-react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useId } from "react";

import { EmptyState } from "@/shared/components/empty-state";

import { useSearch } from "../hooks/use-search";
import type { SearchPost } from "../types/search-post";
import { SearchResultItem } from "./search-result-item";
import { SearchSuggestions } from "./search-suggestions";

type SearchModalProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	posts: SearchPost[];
};

type SearchPhase = "idle" | "pending" | "empty" | "results";

export function SearchModal({ open, onOpenChange, posts }: SearchModalProps) {
	const { query, debouncedQuery, setQuery, results } = useSearch({ posts });
	const titleId = useId();

	const trimmed = debouncedQuery.trim();
	const phase: SearchPhase =
		trimmed === "" ? (query.trim() === "" ? "idle" : "pending") : results.length ? "results" : "empty";

	const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
		setQuery(event.target.value);
	};

	const handleClose = () => {
		onOpenChange(false);
		setQuery("");
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

		const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>("a[href]"));
		if (links.length === 0) return;

		const activeIndex = links.findIndex((link) => link === document.activeElement);
		if (event.key === "ArrowUp" && activeIndex < 0) return;

		event.preventDefault();
		const step = event.key === "ArrowDown" ? 1 : -1;
		const nextIndex = (activeIndex + step + links.length) % links.length;
		links[nextIndex]?.focus();
	};

	return (
		<Dialog
			open={open}
			onClose={handleClose}
			onKeyDown={handleKeyDown}
			aria-labelledby={titleId}
			data-align="start"
			panelClassName="flex w-full max-w-150 flex-col overflow-hidden rounded-20 bg-bg-default shadow-lg"
		>
			<h2 id={titleId} className="sr-only">
				포스트 검색
			</h2>
			<p className="sr-only">제목과 설명, 태그로 포스트를 검색합니다.</p>

			<div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
				{phase === "pending" && "검색 중"}
				{phase === "empty" && "검색 결과 없음"}
				{phase === "results" && `검색 결과 ${results.length}개`}
			</div>

			<div className="flex min-h-14 shrink-0 items-center gap-3 border-b border-border-subtle px-4">
				<Search className="size-4.5 shrink-0 text-text-secondary" aria-hidden />
				<input
					type="text"
					autoFocus
					placeholder="제목, 설명, 태그 검색"
					value={query}
					onChange={handleQueryChange}
					aria-label="검색어"
					className={cn(
						"min-h-11 min-w-0 flex-1 bg-transparent",
						"text-body-md text-text-primary",
						"outline-none placeholder:text-text-tertiary"
					)}
				/>
				<span
					aria-hidden
					className={cn(
						"hidden h-6 shrink-0 items-center px-2",
						"rounded-6 border border-border-subtle",
						"text-key-md text-text-secondary w420:inline-flex"
					)}
				>
					ESC
				</span>
				<div className="w420:hidden">
					<IconButton label="검색 닫기" icon={<X />} onClick={handleClose} />
				</div>
			</div>

			<div className="max-h-search-results min-h-0 overflow-y-auto overscroll-contain">
				{phase === "pending" && (
					<div className="flex items-center justify-center gap-2 py-12 text-small-md text-text-secondary">
						<Spinner />
						검색 중...
					</div>
				)}
				{phase === "idle" && <SearchSuggestions posts={posts} onSelect={handleClose} />}
				{phase === "empty" && (
					<div className="p-4">
						<EmptyState
							title={`"${trimmed}"에 해당하는 글이 없습니다.`}
							description="태그 목록에서 주제별로 찾아보세요."
						/>
					</div>
				)}
				{phase === "results" && (
					<ul key={trimmed} className="animate-fade-in" aria-label="검색 결과">
						{results.map((result) => (
							<li key={result.item.slug}>
								<SearchResultItem result={result} onSelect={handleClose} />
							</li>
						))}
					</ul>
				)}
			</div>

			<div
				className={cn(
					"flex shrink-0 flex-wrap items-center justify-between gap-x-3 px-4 py-2.5",
					"border-t border-border-subtle bg-bg-subtle",
					"text-caption-md text-text-secondary"
				)}
			>
				<span>위아래로 이동, Enter로 열기</span>
				<span className="tabular-nums">총 {posts.length}개의 포스트</span>
			</div>
		</Dialog>
	);
}
