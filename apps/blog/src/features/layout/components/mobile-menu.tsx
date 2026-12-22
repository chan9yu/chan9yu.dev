"use client";
import { DialogTitle, Drawer, IconButton } from "@dev-blog/ui";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { SITE_NAV } from "@/shared/config/site";

import { NavLink } from "./nav-link";

export function MobileMenu() {
	const [isOpen, setIsOpen] = useState(false);

	const handleOpen = () => {
		setIsOpen(true);
	};

	const handleClose = () => {
		setIsOpen(false);
	};

	return (
		<>
			<IconButton label="메뉴 열기" icon={<Menu />} onClick={handleOpen} aria-expanded={isOpen} />

			<Drawer
				open={isOpen}
				onClose={handleClose}
				side="right"
				panelClassName="flex w-72 max-w-drawer flex-col sm:max-w-sm"
			>
				<div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
					<DialogTitle className="text-h3-sm text-text-primary">메뉴</DialogTitle>
					<IconButton label="메뉴 닫기" icon={<X />} onClick={handleClose} />
				</div>

				<nav className="mt-3 flex flex-col gap-1 px-3" aria-label="모바일 메뉴">
					{SITE_NAV.map((item) => (
						<NavLink key={item.href} href={item.href} onClick={handleClose} isMobile>
							{item.label}
						</NavLink>
					))}
				</nav>
			</Drawer>
		</>
	);
}
