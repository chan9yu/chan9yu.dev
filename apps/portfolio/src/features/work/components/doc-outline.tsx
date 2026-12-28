import { cn, DialogTitle, Drawer, IconButton } from "@chan9yu/ui";
import { X } from "lucide-react";
import type { MouseEvent } from "react";
import { useRef, useState } from "react";

import { useAppAddress } from "../../../shared/hooks/use-app-address";
import type { SectionHeading } from "../../../shared/types/project-document";
import { useActiveSection } from "../hooks/use-active-section";
import { getSectionElement } from "../utils/section-anchor";

type DocOutlineProps = {
	idPrefix: string;
	sections: readonly SectionHeading[];
};

export function DocOutline({ idPrefix, sections }: DocOutlineProps) {
	const { replaceAddress } = useAppAddress();

	const [isOpen, setOpen] = useState(false);
	const pendingTarget = useRef<HTMLElement | null>(null);
	const current = useActiveSection(idPrefix, sections);

	const handleOpen = () => setOpen(true);
	const handleCloseClick = () => setOpen(false);

	const handleClose = () => {
		setOpen(false);
		pendingTarget.current?.scrollIntoView({ block: "start" });
		pendingTarget.current = null;
	};

	const handleOutlineClick = (section: SectionHeading) => {
		return (event: MouseEvent<HTMLAnchorElement>) => {
			const shouldUseNativeNavigation =
				event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
			if (shouldUseNativeNavigation) {
				return;
			}

			const target = getSectionElement(idPrefix, section.id);
			event.preventDefault();
			if (isOpen) {
				pendingTarget.current = target;
				setOpen(false);
			} else {
				target.scrollIntoView({ block: "start" });
				target.focus({ preventScroll: true });
			}
			replaceAddress({ hash: `#${section.id}` });
		};
	};

	const links = sections.map((section) => (
		<a
			key={section.id}
			aria-current={current === section.id ? "location" : undefined}
			href={`#${section.id}`}
			onClick={handleOutlineClick(section)}
			className={cn(
				"rounded-6",
				current === section.id && "text-accent-default underline underline-offset-4",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
			)}
		>
			{section.title}
		</a>
	));

	return (
		<>
			<nav
				aria-label="목차"
				className="hidden w-31 flex-col gap-2 border-l border-border-subtle py-0.5 pl-3 text-caption-md text-text-tertiary @5xl:flex"
			>
				{links}
			</nav>
			<button
				type="button"
				aria-haspopup="dialog"
				aria-expanded={isOpen}
				onClick={handleOpen}
				className="rounded-full border border-border-default bg-bg-default px-4 py-2 text-small-strong text-text-primary shadow-md focus-visible:control-focus @5xl:hidden"
			>
				목차
			</button>
			<Drawer open={isOpen} onClose={handleClose} finalFocusRef={pendingTarget} panelClassName="flex flex-col">
				<div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
					<DialogTitle className="text-h3-sm text-text-primary">목차</DialogTitle>
					<IconButton label="목차 닫기" icon={<X />} onClick={handleCloseClick} />
				</div>
				<nav
					aria-label="목차"
					className="flex min-h-0 flex-col gap-4 overflow-y-auto p-6 text-body-md text-text-primary"
				>
					{links}
				</nav>
			</Drawer>
		</>
	);
}
