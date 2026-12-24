import Link from "next/link";

import type { BreadcrumbItem } from "../types/breadcrumb";

type BreadcrumbProps = {
	items: BreadcrumbItem[];
};

export function Breadcrumb({ items }: BreadcrumbProps) {
	if (items.length < 2) {
		return null;
	}

	return (
		<nav aria-label="위치" className="min-w-0">
			<ol className="flex flex-wrap items-center gap-2 text-small-md text-text-secondary">
				{items.map((item, index) => {
					const isLast = index === items.length - 1;

					return (
						<li key={item.href ?? item.label} className="flex min-w-0 items-center gap-2">
							{isLast || !item.href ? (
								<span aria-current={isLast ? "page" : undefined} className="truncate text-text-primary">
									{item.label}
								</span>
							) : (
								<Link
									href={item.href}
									className="truncate transition-colors hover:text-accent-default focus-visible:control-focus"
								>
									{item.label}
								</Link>
							)}
							{!isLast && (
								<span aria-hidden className="shrink-0 text-text-tertiary">
									/
								</span>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}
