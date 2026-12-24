import type { FuseResult } from "fuse.js";

import type { SearchPost } from "./search-post";

export type SearchResult = FuseResult<SearchPost>;
