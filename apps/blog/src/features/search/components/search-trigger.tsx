"use client";

import { IconButton } from "@dev-blog/ui";
import { Search } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { useSearchShortcut } from "../hooks/use-search-shortcut";
import type { SearchPost } from "../types/search-post";

const SearchModal = dynamic(() => import("./search-modal").then((mod) => ({ default: mod.SearchModal })), {
	ssr: false
});

type SearchTriggerProps = {
	posts: SearchPost[];
};

export function SearchTrigger({ posts }: SearchTriggerProps) {
	const [open, setOpen] = useState(false);
	const [mounted, setMounted] = useState(false);

	const handleOpen = () => {
		setMounted(true);
		setOpen(true);
	};

	useSearchShortcut(handleOpen);

	return (
		<>
			<IconButton onClick={handleOpen} label="검색 열기" aria-keyshortcuts="Meta+k Control+k" icon={<Search />} />
			{mounted && <SearchModal open={open} onOpenChange={setOpen} posts={posts} />}
		</>
	);
}
