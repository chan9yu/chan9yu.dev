import type { MouseEvent } from "react";
import { useRef, useState } from "react";

function navigateToHeading(heading: HTMLElement) {
	heading.scrollIntoView();
	window.history.replaceState(null, "", `#${heading.id}`);
	heading.focus({ preventScroll: true });
}

export function useTocNavigation() {
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const pendingHeading = useRef<HTMLElement | null>(null);

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();

		const id = event.currentTarget.dataset.tocId;
		if (!id) {
			return;
		}

		const element = document.getElementById(id);
		if (!element) {
			return;
		}

		if (isMobileOpen) {
			pendingHeading.current = element;
			setIsMobileOpen(false);
			return;
		}

		navigateToHeading(element);
	};

	const handleOpenMobile = () => setIsMobileOpen(true);
	const handleCloseMobile = () => setIsMobileOpen(false);

	const handleAfterClose = () => {
		setIsMobileOpen(false);
		const heading = pendingHeading.current;
		pendingHeading.current = null;
		if (heading) {
			navigateToHeading(heading);
		}
	};

	return {
		isMobileOpen,
		finalFocusRef: pendingHeading,
		handleClick,
		handleOpenMobile,
		handleCloseMobile,
		handleAfterClose
	};
}
