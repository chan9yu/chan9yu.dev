import { Button } from "@dev-blog/ui";
import type { ReactNode } from "react";

type SocialLinksProps = {
	items: {
		label: string;
		href: string;
		icon: ReactNode;
	}[];
	size?: "default" | "compact";
};

export function SocialLinks({ items, size = "default" }: SocialLinksProps) {
	const buttonSize = size === "compact" ? "sm" : "md";

	return (
		<ul className="flex flex-wrap gap-2">
			{items.map((item) => {
				const isExternal = /^https?:\/\//i.test(item.href);

				return (
					<li key={item.href}>
						<Button
							as="a"
							href={item.href}
							target={isExternal ? "_blank" : undefined}
							rel={isExternal ? "noopener noreferrer" : undefined}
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
