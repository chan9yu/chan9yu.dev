import { cn, Input } from "@dev-blog/ui";
import { Search } from "lucide-react";
import type { ChangeEvent } from "react";
import { useId, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";

import { usePresentation } from "../../../shared/hooks/use-presentation";
import { useSearchCombobox } from "../hooks/use-search-combobox";
import type { SearchItem, SearchMoreLink } from "../types/search";
import { getEmptySearchTitle } from "../utils/search-message";
import { EmptyResult } from "./empty-result";
import { KeyCap } from "./key-cap";
import { ResultOption } from "./result-option";

type SearchPanelProps = {
	items: readonly SearchItem[];
	moreLink: SearchMoreLink;
};

export function SearchPanel({ items, moreLink }: SearchPanelProps) {
	const isScreen = usePresentation() === "screen";
	const search = useSearchCombobox(items, isScreen);
	const navigate = useNavigate();
	const location = useLocation();
	const baseId = useId();
	const resultsRef = useRef<HTMLDivElement>(null);

	const listboxId = `${baseId}-listbox`;
	const toOptionId = (index: number) => `${baseId}-option-${index}`;
	const hasResults = search.resultCount > 0;
	const emptyTitle = getEmptySearchTitle(search.query.trim());

	useLayoutEffect(() => {
		resultsRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
	}, [search.activeIndex]);

	const handleQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
		search.changeQuery(event.currentTarget.value);
		const scroller = isScreen ? document.scrollingElement : resultsRef.current;
		scroller?.scrollTo({ top: 0 });
	};

	const handleCancel = () => {
		const isFirstEntry = location.key === "default";
		if (isFirstEntry) {
			navigate("/");
			return;
		}

		navigate(-1);
	};

	const comboboxProps = {
		role: "combobox",
		"aria-label": "검색",
		"aria-expanded": hasResults,
		"aria-controls": listboxId,
		"aria-autocomplete": "list",
		"aria-activedescendant": search.hasActiveOption ? toOptionId(search.activeIndex) : undefined,
		placeholder: "프로젝트와 글 검색",
		autoComplete: "off",
		spellCheck: false,
		autoFocus: true,
		value: search.query,
		onChange: handleQueryChange,
		onKeyDown: search.handleKeyDown
	} as const;

	const listbox = (
		<div id={listboxId} role="listbox" aria-label="검색 결과" className={cn("flex flex-col", isScreen && "gap-1.5")}>
			{search.groups.map((group, groupIndex) => {
				const labelId = `${baseId}-group-${groupIndex}`;
				return (
					<div key={group.label} role="group" aria-labelledby={labelId} className="flex flex-col">
						<div
							id={labelId}
							className={cn("text-caption-md text-text-secondary", isScreen ? "pt-3.5 pb-1 pl-1" : "px-3 pt-2.5 pb-1")}
						>
							{group.label}
						</div>
						<div className={cn("flex flex-col", isScreen && "mt-1.5 rounded-24 bg-bg-default px-4 py-1")}>
							{group.entries.map(({ item, index }) => (
								<ResultOption
									key={`${item.title} ${item.target.kind}`}
									id={toOptionId(index)}
									item={item}
									isActive={index === search.activeIndex}
									isScreen={isScreen}
									onOpen={search.openItem}
								/>
							))}
						</div>
					</div>
				);
			})}
		</div>
	);

	const status = (
		<p role="status" className="sr-only">
			{hasResults ? `결과 ${search.resultCount}개` : emptyTitle}
		</p>
	);

	if (isScreen) {
		return (
			<div className="flex flex-col break-keep">
				<div className="flex h-11 items-center gap-3 px-4">
					<Input
						size="md"
						leadingIcon={<Search size={18} nonScalingStroke />}
						className="min-w-0 flex-1"
						{...comboboxProps}
					/>
					<button
						type="button"
						onClick={handleCancel}
						className="shrink-0 rounded-6 text-small-md text-accent-default focus-visible:control-focus"
					>
						취소
					</button>
				</div>
				<div ref={resultsRef} className="flex flex-col px-4 pt-3 pb-4">
					{listbox}
					{!hasResults && <EmptyResult title={emptyTitle} moreLink={moreLink} isScreen />}
				</div>
				{status}
			</div>
		);
	}

	return (
		<div
			className={cn(
				"flex w-full flex-col overflow-hidden",
				"rounded-16 border border-border-default bg-bg-default break-keep shadow-window"
			)}
		>
			<div className="flex h-14 shrink-0 items-center gap-3 border-b border-border-subtle pr-4 pl-5">
				<Search aria-hidden className="shrink-0 text-text-secondary" size={20} nonScalingStroke />
				<input
					{...comboboxProps}
					className={cn(
						"min-w-0 flex-1 bg-transparent",
						"text-body-md text-text-primary",
						"caret-text-primary placeholder:text-text-tertiary focus:outline-hidden"
					)}
				/>
				<KeyCap aria-hidden>esc</KeyCap>
			</div>
			<div ref={resultsRef} className="max-h-120 min-h-0 overflow-y-auto px-2 pt-1 pb-2">
				{listbox}
				{!hasResults && <EmptyResult title={emptyTitle} moreLink={moreLink} isScreen={false} />}
			</div>
			{status}
		</div>
	);
}
