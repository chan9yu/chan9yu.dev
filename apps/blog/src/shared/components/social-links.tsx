import { Button, cn } from "@chan9yu/ui";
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
					<li key={item.href} className="group">
						<div
							className={cn(
								"flex rounded-full transition duration-base group-hover:shadow-md",
								"motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105"
							)}
						>
							<Button
								as="a"
								href={item.href}
								target={shouldOpenInNewTab ? "_blank" : undefined}
								rel={shouldOpenInNewTab ? "noopener noreferrer" : undefined}
								kind="gray"
								size={buttonSize}
								leadingIcon={
									<span className="inline-flex transition-transform duration-base motion-safe:group-hover:rotate-12">
										{item.icon}
									</span>
								}
							>
								{item.label}
							</Button>
						</div>
					</li>
				);
			})}
		</ul>
	);
}
