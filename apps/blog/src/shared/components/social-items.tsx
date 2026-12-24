import { BriefcaseBusiness, Mail } from "lucide-react";

import GithubIcon from "@/shared/assets/svgs/github.svg";
import LinkedinIcon from "@/shared/assets/svgs/linkedin.svg";
import { SITE_SOCIALS } from "@/shared/config/site";

type SocialIconName = (typeof SITE_SOCIALS)[number]["iconName"];

const ICON_MAP = {
	Github: GithubIcon,
	Linkedin: LinkedinIcon,
	Mail
} satisfies Record<SocialIconName, unknown>;

export const SOCIAL_ITEMS = SITE_SOCIALS.map(({ label, href, iconName }) => {
	const Icon = ICON_MAP[iconName];

	return {
		label,
		href,
		icon: <Icon className="size-4" aria-hidden />
	};
});

export const PORTFOLIO_ITEM = {
	label: "Portfolio",
	href: "/portfolio",
	icon: <BriefcaseBusiness className="size-4" aria-hidden />,
	shouldOpenInNewTab: true
};
