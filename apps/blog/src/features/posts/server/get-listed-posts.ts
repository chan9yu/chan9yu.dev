import { cache } from "react";

import type { ExternalPost } from "@/shared/types/frontmatter";
import type { ListedPost } from "@/shared/types/post";

import { sortPostsByDateDescending } from "../utils/sort-posts-by-date-descending";
import { getPublicPosts } from "./get-public-posts";
import { readExternalPosts } from "./read-external-posts";

declare const BLOG_EXTERNAL_POSTS: string;

function getExternalPosts(): ExternalPost[] {
	if (process.env.NODE_ENV === "production") {
		return JSON.parse(BLOG_EXTERNAL_POSTS);
	}

	return readExternalPosts();
}

export const getListedPosts = cache((): ListedPost[] =>
	sortPostsByDateDescending([...getPublicPosts(), ...getExternalPosts()])
);
