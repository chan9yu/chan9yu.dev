import { cache } from "react";

import type { PostSummary } from "@/shared/types/post";

import { getAllPosts } from "./get-all-posts";

declare const BLOG_PUBLIC_POSTS: string;

export const getPublicPosts = cache((): PostSummary[] => {
	if (process.env.NODE_ENV === "production") {
		return JSON.parse(BLOG_PUBLIC_POSTS);
	}

	return getAllPosts();
});
