"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { useSearchShortcut } from "../hooks/use-search-shortcut";
import type { SearchPost } from "../types/search-post";
import { SearchButton } from "./search-button";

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
			<SearchButton onClick={handleOpen} />
			{mounted && <SearchModal open={open} onOpenChange={setOpen} posts={posts} />}
		</>
	);
}
