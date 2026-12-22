import { cache } from "react";

import { getPostsByTag } from "@/shared/lib/tags/get-posts-by-tag";
import type { ListedPost } from "@/shared/types/post";

export const findPostsByTag = cache((posts: ListedPost[], decoded: string) => getPostsByTag(posts, decoded));
