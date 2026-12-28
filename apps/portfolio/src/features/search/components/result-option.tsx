import { cn } from "@chan9yu/ui";
import { memo } from "react";

import type { SearchItem } from "../types/search";
import { KeyCap } from "./key-cap";
import { ResultIcon } from "./result-icon";

type ResultOptionProps = {
	id: string;
	item: SearchItem;
	isActive: boolean;
	isScreen: boolean;
	onOpen: (item: SearchItem) => void;
};

export const ResultOption = memo(function ResultOption({ id, item, isActive, isScreen, onOpen }: ResultOptionProps) {
	const handleClick = () => {
		onOpen(item);
	};

	if (isScreen) {
		return (
			<div
				id={id}
				role="option"
				aria-selected={isActive}
				onClick={handleClick}
				className={cn(
					"flex items-center gap-3 py-3",
					"border-b border-border-subtle",
					"cursor-pointer last:border-b-0 aria-selected:bg-bg-subtle"
				)}
			>
				<ResultIcon item={item} size={20} />
				<span className="flex min-w-0 flex-1 flex-col">
					<span className="text-small-strong text-text-primary">{item.title}</span>
					{item.detail && <span className="text-small-md wrap-anywhere text-text-secondary">{item.detail}</span>}
				</span>
			</div>
		);
	}

	return (
		<div
			id={id}
			role="option"
			aria-selected={isActive}
			onClick={handleClick}
			className="flex min-h-12 cursor-pointer items-center gap-3 rounded-8 px-3 py-2 aria-selected:bg-bg-subtle"
		>
			<ResultIcon item={item} size={18} />
			<span className="max-w-1/2 min-w-0 text-small-strong wrap-anywhere text-text-primary">{item.title}</span>
			<span className="min-w-0 flex-1 text-small-md wrap-anywhere text-text-secondary">{item.detail}</span>
			{isActive && (
				<span aria-hidden className="flex shrink-0 items-center gap-1.5">
					<span className="text-caption-md text-text-secondary">열기</span>
					<KeyCap>Enter</KeyCap>
				</span>
			)}
		</div>
	);
});
