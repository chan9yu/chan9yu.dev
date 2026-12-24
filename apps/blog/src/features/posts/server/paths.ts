import { join } from "node:path";

const CONTENTS_DIR = join(process.cwd(), "..", "..", "contents", "blog");

export const POSTS_DIR = join(CONTENTS_DIR, "posts");
export const EXTERNAL_POSTS_FILE = join(CONTENTS_DIR, "external-posts.json");
