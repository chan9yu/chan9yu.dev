import { Button } from "@chan9yu/ui";
import type { ReactNode } from "react";

type SocialLinksProps = {
	items: {
		label: string;
		href: string;
		icon: ReactNode;
		shouldOpenInNewTab?: boolean;
	}[];
	size?: "default" | "compact";
};

export function SocialLinks({ items, size = "default" }: SocialLinksProps) {
	const buttonSize = size === "compact" ? "sm" : "md";

	return (
		<ul className="flex flex-wrap gap-2">
			{items.map((item) => {
				const isExternal = /^https?:\/\//i.test(item.href);
				const shouldOpenInNewTab = isExternal || item.shouldOpenInNewTab;

				return (
					<li key={item.href}>
						<Button
							as="a"
							href={item.href}
							target={shouldOpenInNewTab ? "_blank" : undefined}
							rel={shouldOpenInNewTab ? "noopener noreferrer" : undefined}
							kind="gray"
							size={buttonSize}
							leadingIcon={item.icon}
						>
							{item.label}
						</Button>
					</li>
				);
			})}
		</ul>
	);
}
