import type { PostSummary } from "@/shared/types/post";

export type SearchPost = Pick<PostSummary, "slug" | "title" | "description" | "tags" | "date"> & { url?: string };
