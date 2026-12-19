import type { CopyStatus } from "@dev-blog/ui";

export const FEEDBACK_DURATION_MS = 2000;

export const STATUS_MESSAGE: Record<CopyStatus, string> = {
	idle: "",
	copied: "복사했습니다",
	failed: "복사하지 못했습니다"
};
