const TABBABLE_SELECTOR = [
	"a[href]",
	"button",
	"input",
	"select",
	"textarea",
	"details > summary:first-of-type",
	"iframe",
	"audio[controls]",
	"video[controls]",
	'[contenteditable=""]',
	'[contenteditable="true" i]',
	'[contenteditable="plaintext-only" i]',
	"[tabindex]"
].join(", ");

function isTabbable(element: HTMLElement) {
	if (element.matches(":disabled, input[type=hidden]") || element.closest("[inert], [hidden]")) {
		return false;
	}

	const hasTabIndex = element.hasAttribute("tabindex");
	if (hasTabIndex && element.tabIndex < 0) {
		return false;
	}

	const isNestedEditable = element.isContentEditable && element.parentElement?.isContentEditable;
	if (!hasTabIndex && isNestedEditable) {
		return false;
	}

	return element.checkVisibility({ checkVisibilityCSS: true });
}

function tabOrder(element: HTMLElement) {
	return element.tabIndex > 0 ? element.tabIndex : Number.MAX_SAFE_INTEGER;
}

export function getTabbables(root: HTMLElement) {
	const candidates = Array.from(root.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR))
		.filter(isTabbable)
		.sort((a, b) => tabOrder(a) - tabOrder(b));

	return candidates.filter((element) => {
		if (!(element instanceof HTMLInputElement) || element.type !== "radio" || !element.name) {
			return true;
		}

		const group = candidates.filter(
			(other) =>
				other instanceof HTMLInputElement &&
				other.type === "radio" &&
				other.form === element.form &&
				other.name === element.name
		);

		const stop =
			group.find((other) => other === document.activeElement) ??
			group.find((other) => other.matches(":checked")) ??
			group[0];

		return element === stop;
	});
}
