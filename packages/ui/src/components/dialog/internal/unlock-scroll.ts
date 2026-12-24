export function unlockScroll() {
	if (document.querySelector("dialog[open]")) {
		return;
	}

	delete document.documentElement.dataset.modalOpen;
}
