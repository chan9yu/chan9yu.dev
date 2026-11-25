import { formatCareerLength } from "../../../shared/lib/career";
import { profile } from "../../../shared/lib/profile";

const joinedMonth = `${profile.joined.year}.${String(profile.joined.month).padStart(2, "0")}`;

export const WHOAMI_ROWS = [
	{ label: "이름", value: profile.name },
	{ label: "회사", value: `${profile.company} (${joinedMonth} ~)` },
	{ label: "하는 일", value: `${profile.position}. ${profile.scope}` },
	{ label: "경력", value: formatCareerLength(profile.joined, new Date()) },
	{ label: "기술", value: profile.mainSkills.join(", ") },
	{ label: "메일", value: profile.email },
	{ label: "블로그", value: profile.blog.label }
];
