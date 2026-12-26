import { cn } from "@chan9yu/ui";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/shared/components/container";
import { SITE_NAV } from "@/shared/config/site";

import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ThemeSwitcher } from "./theme-switcher";

type HeaderProps = {
	searchSlot: ReactNode;
};

export function Header({ searchSlot }: HeaderProps) {
	return (
		<header
			data-scroll-border
			className={cn(
				"sticky top-0 z-sticky",
				"border-b border-border-subtle bg-bg-default",
				"print:static short:static"
			)}
		>
			<Container>
				<nav
					className="flex min-h-16 items-center justify-between gap-2 py-2 short:min-h-11 short:py-0"
					aria-label="주요 메뉴"
				>
					<Link
						href="/"
						aria-label="chan9yu 홈"
						className="flex min-h-11 items-center text-label-lg whitespace-nowrap text-text-primary"
					>
						{"<chan9yu />"}
					</Link>

					<div className="flex items-center gap-1 md:gap-2">
						<div className="mr-1 hidden items-center gap-1 md:flex">
							{SITE_NAV.map((item) => (
								<NavLink key={item.href} href={item.href}>
									{item.label}
								</NavLink>
							))}
						</div>
						{searchSlot}
						<ThemeSwitcher />
						<div className="md:hidden">
							<MobileMenu />
						</div>
					</div>
				</nav>
			</Container>
		</header>
	);
}
