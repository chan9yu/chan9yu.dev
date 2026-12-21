import type { CopyStatus } from "@dev-blog/ui";

export const COPIED_FEEDBACK_MS = 2000;

export const COPY_LABEL: Record<CopyStatus, string> = {
	idle: "코드 복사",
	copied: "복사됨",
	failed: "복사 실패"
};
