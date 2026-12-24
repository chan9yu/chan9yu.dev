import { Rss } from "lucide-react";
import type { ReactNode } from "react";

type FooterLink = {
	href: string;
	label: string;
	isExternal: boolean;
	icon?: ReactNode;
};

export const FOOTER_LINKS: ReadonlyArray<FooterLink> = [
	{ href: "/rss", label: "RSS", isExternal: true, icon: <Rss className="size-4" aria-hidden /> },
	{ href: "https://github.com/chan9yu", label: "GitHub", isExternal: true },
	{ href: "mailto:dev.cgyeo@gmail.com", label: "Email", isExternal: false }
];
