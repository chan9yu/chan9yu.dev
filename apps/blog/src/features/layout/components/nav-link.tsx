"use client";

import { cn } from "@dev-blog/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import { NavigationHint } from "./navigation-hint";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
	exact?: boolean;
	mobile?: boolean;
};

const NAV_LINK = {
	desktop: "h-10 rounded-full text-label-md",
	mobile: "h-11 rounded-8 text-body-md",
	active: "bg-accent-subtle text-accent-default",
	inactive: "text-text-secondary hover:bg-bg-muted"
} as const;

function resolveIsActive(pathname: string, target: string | null | undefined, exact: boolean) {
	if (target === undefined || target === null) {
		return false;
	}

	if (exact || target === "/") {
		return pathname === target;
	}

	return pathname === target || pathname.startsWith(`${target}/`);
}

export function NavLink({ href, exact = false, mobile = false, children, ...rest }: NavLinkProps) {
	const pathname = usePathname();
	const target = typeof href === "string" ? href : href.pathname;
	const isActive = resolveIsActive(pathname, target, exact);

	return (
		<Link
			href={href}
			aria-current={isActive ? "page" : undefined}
			className={cn(
				"relative inline-flex items-center px-3 whitespace-nowrap",
				"transition-colors focus-visible:control-focus",
				mobile ? NAV_LINK.mobile : NAV_LINK.desktop,
				isActive ? NAV_LINK.active : NAV_LINK.inactive
			)}
			{...rest}
		>
			{children}
			<NavigationHint />
		</Link>
	);
}
