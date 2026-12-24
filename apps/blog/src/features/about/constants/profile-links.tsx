import { BookOpen } from "lucide-react";

import { PORTFOLIO_ITEM, SOCIAL_ITEMS } from "@/shared/components/social-items";

export const PROFILE_LINKS = [
	...SOCIAL_ITEMS,
	PORTFOLIO_ITEM,
	{
		label: "Storybook",
		href: "https://chan9yu.github.io/chan9yu.dev/",
		icon: <BookOpen className="size-4" aria-hidden />
	}
];
