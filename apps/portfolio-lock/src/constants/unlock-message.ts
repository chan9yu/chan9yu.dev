import type { LockMessage } from "../utils/unlock-form";

export const INTRO_TEXT =
	"이력 정보가 담겨 있어 비공개로 운영합니다. 지원서에 첨부한 링크를 열거나 전달받은 비밀번호를 입력해 주세요.";

export const MESSAGE_TEXTS: Record<LockMessage, string> = {
	wrong: "비밀번호가 맞지 않습니다. 다시 입력해 주세요.",
	linkRejected: "이 링크는 더 이상 열리지 않습니다. 비밀번호를 입력하거나 링크를 다시 요청해 주세요.",
	blocked: "5번 틀려서 10분 동안 입력이 막힙니다.",
	failed: "비밀번호를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요."
};
