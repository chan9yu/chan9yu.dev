import type { CopyStatus } from "@dev-blog/ui";

export const FEEDBACK_DURATION_MS = 1600;

export const COPY_STATUS_MESSAGE: Record<CopyStatus, string> = {
	idle: "",
	copied: "링크를 복사했습니다",
	failed: "링크를 복사하지 못했습니다"
};
