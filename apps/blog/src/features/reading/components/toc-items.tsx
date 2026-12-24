import type { TocItem } from "@dev-blog/mdx/plugins";
import { cn, tv } from "@dev-blog/ui";
import type { MouseEvent } from "react";

const tocLink = tv({
	base: [
		"flex min-h-8 items-center py-1.5 text-caption-md transition-colors pointer-coarse:min-h-11",
		"focus-visible:control-focus-inset"
	],
	variants: {
		level: {
			1: "pl-3",
			2: "pl-6",
			3: "pl-9"
		}
	}
});

type TocItemsProps = {
	items: TocItem[];
	activeId: string | null;
	placement: "rail" | "sheet";
	onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function TocItems({ items, activeId, placement, onClick }: TocItemsProps) {
	return items.map((item) => {
		const isActive = activeId === item.id;

		return (
			<li key={item.id}>
				<a
					href={`#${item.id}`}
					data-toc-id={item.id}
					onClick={onClick}
					aria-current={isActive ? "location" : undefined}
					className={cn(
						tocLink({ level: item.level }),
						isActive ? "text-accent-default" : "text-text-secondary hover:text-text-primary",
						placement === "rail" && ["border-l-2", isActive ? "border-accent-default" : "border-transparent"],
						placement === "sheet" && ["rounded-8 pr-3", isActive && "bg-accent-subtle"]
					)}
				>
					{item.text}
				</a>
			</li>
		);
	});
}
