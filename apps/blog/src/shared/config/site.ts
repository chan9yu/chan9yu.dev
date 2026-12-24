import packageJson from "../../../package.json" with { type: "json" };

export const APP_VERSION = packageJson.version;

type NavItem = {
	href: string;
	label: string;
};

export const SITE_NAV: NavItem[] = [
	{
		href: "/",
		label: "홈"
	},
	{
		href: "/posts",
		label: "포스트"
	},
	{
		href: "/series",
		label: "시리즈"
	},
	{
		href: "/tags",
		label: "태그"
	},
	{
		href: "/about",
		label: "About"
	}
];

export const SITE_METADATA = {
	name: "chan9yu",
	siteName: "chan9yu 기술블로그",
	title: "여찬규의 프론트엔드 개발 블로그 | chan9yu",
	description:
		"프론트엔드 개발자 여찬규의 기술 블로그입니다. 사용자 경험과 웹 성능, AI와 함께 개발하는 방식을 다루고, 개발하면서 겪은 문제와 그때 내린 판단을 기록합니다.",
	url: "https://chan9yu.dev",
	author: "여찬규",
	locale: "ko_KR",
	avatar: "https://avatars.githubusercontent.com/u/80776262?v=4",
	themeColor: "#4f46e5",
	backgroundColor: "#ffffff"
} as const;

export const SITE_HOSTNAME = new URL(SITE_METADATA.url).hostname;

export const OG_IMAGE_SIZE = {
	width: 1200,
	height: 630
} as const;

export const OG_DEFAULT_IMAGE = {
	url: "/images/og-default.jpg",
	...OG_IMAGE_SIZE
} as const;

type SocialLinkConfig = {
	label: string;
	href: string;
	iconName: "Github" | "Linkedin" | "Mail";
};

export const SITE_SOCIALS: SocialLinkConfig[] = [
	{
		label: "GitHub",
		href: "https://github.com/chan9yu",
		iconName: "Github"
	},
	{
		label: "LinkedIn",
		href: "https://linkedin.com/in/chan9yu",
		iconName: "Linkedin"
	},
	{
		label: "Email",
		href: "mailto:dev.cgyeo@gmail.com",
		iconName: "Mail"
	}
];

export function getSiteUrl() {
	const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
	if (explicit) {
		try {
			const parsed = new URL(explicit);
			if (process.env.NODE_ENV === "production" && parsed.protocol !== "https:") {
				throw new Error(`NEXT_PUBLIC_SITE_URL must use https:// in production (got "${parsed.protocol}//")`);
			}

			return explicit.replace(/\/+$/, "");
		} catch (error) {
			if (process.env.NODE_ENV === "production") {
				throw error;
			}
			console.warn(`[getSiteUrl] NEXT_PUBLIC_SITE_URL="${explicit}"이 URL로 파싱되지 않아 무시합니다`);
		}
	}

	if (process.env.VERCEL_ENV === "production") {
		return SITE_METADATA.url;
	}

	if (process.env.VERCEL_URL) {
		return `https://${process.env.VERCEL_URL}`;
	}

	return "http://localhost:3100";
}
