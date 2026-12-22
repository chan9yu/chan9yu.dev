"use client";

import { cn } from "@dev-blog/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import { resolveIsActive } from "../utils/resolve-is-active";
import { NavigationHint } from "./navigation-hint";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
	isExact?: boolean;
	isMobile?: boolean;
};

export function NavLink({ href, isExact = false, isMobile = false, children, ...rest }: NavLinkProps) {
	const pathname = usePathname();
	const target = typeof href === "string" ? href : href.pathname;
	const isActive = resolveIsActive(pathname, target, isExact);

	return (
		<Link
			href={href}
			aria-current={isActive ? "page" : undefined}
			className={cn(
				"relative inline-flex items-center px-3 whitespace-nowrap",
				"transition-colors focus-visible:control-focus",
				isMobile ? "h-11 rounded-8 text-body-md" : "h-10 rounded-full text-label-md",
				isActive ? "bg-accent-subtle text-accent-default" : "text-text-secondary hover:bg-bg-muted"
			)}
			{...rest}
		>
			{children}
			<NavigationHint />
		</Link>
	);
}
