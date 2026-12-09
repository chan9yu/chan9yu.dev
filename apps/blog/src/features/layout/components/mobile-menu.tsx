"use client";
import { IconButton } from "@dev-blog/ui";
import { Drawer } from "@dev-blog/ui";
import { Menu, X } from "lucide-react";
import { useId, useState } from "react";

import { SITE_NAV } from "@/shared/config/site";

import { NavLink } from "./nav-link";

export function MobileMenu() {
	const [open, setOpen] = useState(false);
	const titleId = useId();

	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);

	return (
		<>
			<IconButton label="메뉴 열기" icon={<Menu />} onClick={handleOpen} aria-expanded={open} />

			<Drawer
				open={open}
				onClose={handleClose}
				side="right"
				aria-labelledby={titleId}
				panelClassName="flex w-72 max-w-drawer flex-col sm:max-w-sm"
			>
				<div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
					<h2 id={titleId} className="text-h3-sm text-text-primary">
						메뉴
					</h2>
					<IconButton label="메뉴 닫기" icon={<X />} onClick={handleClose} />
				</div>

				<nav className="mt-3 flex flex-col gap-1 px-3" aria-label="모바일 메뉴">
					{SITE_NAV.map((item) => (
						<NavLink key={item.href} href={item.href} onClick={handleClose} mobile>
							{item.label}
						</NavLink>
					))}
				</nav>
			</Drawer>
		</>
	);
}
