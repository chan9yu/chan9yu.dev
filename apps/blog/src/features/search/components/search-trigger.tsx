"use client";

import { IconButton } from "@dev-blog/ui";
import { Search } from "lucide-react";
import { useState } from "react";

import { useSearchShortcut } from "../hooks/use-search-shortcut";
import type { SearchPost } from "../types/search-post";
import { LazySearchModal } from "./lazy-search-modal";

type SearchTriggerProps = {
	posts: SearchPost[];
};

export function SearchTrigger({ posts }: SearchTriggerProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [isMounted, setIsMounted] = useState(false);

	const handleOpen = () => {
		setIsMounted(true);
		setIsOpen(true);
	};

	useSearchShortcut(handleOpen);

	return (
		<>
			<IconButton onClick={handleOpen} label="검색 열기" aria-keyshortcuts="Meta+k Control+k" icon={<Search />} />
			{isMounted && <LazySearchModal open={isOpen} onOpenChange={setIsOpen} posts={posts} />}
		</>
	);
}
