import type { Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

import { gotoAndWaitForHydration, HYDRATION_TIMEOUT_MS } from "./helpers";

type DialogA11yTarget = {
	describeTitle: string;
	triggerName: string;
	dialogName: string;
};

const EXTRA_FORWARD_TABS = 2;
const REVERSE_TABS = 3;

async function expectFocusInside(dialog: Locator, step?: string) {
	const isFocusInside = await dialog.evaluate((element) => element.contains(document.activeElement));
	expect(isFocusInside, step).toBe(true);
}

export function defineDialogA11yTests({ describeTitle, triggerName, dialogName }: DialogA11yTarget) {
	test.describe(describeTitle, () => {
		test.beforeEach(async ({ page }) => {
			await gotoAndWaitForHydration(page, "/posts");
		});

		async function openDialog(page: Page) {
			const trigger = page.getByRole("button", { name: triggerName });
			await trigger.click();

			const dialog = page.getByRole("dialog", { name: dialogName });
			await expect(dialog).toBeVisible({ timeout: HYDRATION_TIMEOUT_MS });

			return { trigger, dialog };
		}

		test("Tab 순환이 대화상자 안에서만 돈다", async ({ page }) => {
			const { dialog } = await openDialog(page);

			const focusableCount = await dialog.evaluate(
				(element) => element.querySelectorAll("a[href], button, input, [tabindex]").length
			);
			expect(focusableCount).toBeGreaterThan(0);

			for (let index = 0; index < focusableCount + EXTRA_FORWARD_TABS; index += 1) {
				await page.keyboard.press("Tab");
				await expectFocusInside(dialog, `Tab ${index + 1}회 뒤 포커스가 대화상자 안에 있어야 한다`);
			}

			for (let index = 0; index < REVERSE_TABS; index += 1) {
				await page.keyboard.press("Shift+Tab");
				await expectFocusInside(dialog, `Shift+Tab ${index + 1}회 뒤 포커스가 대화상자 안에 있어야 한다`);
			}
		});

		test("닫으면 포커스가 연 버튼으로 돌아간다", async ({ page }) => {
			const { trigger, dialog } = await openDialog(page);

			await page.keyboard.press("Escape");
			await expect(dialog).toBeHidden();
			await expect(trigger).toBeFocused();
		});

		test("여는 동안 본문이 가로로 밀리지 않는다", async ({ page }) => {
			const main = page.locator("main");
			const boxBefore = await main.boundingBox();
			expect(boxBefore).not.toBeNull();

			await openDialog(page);

			const boxAfter = await main.boundingBox();
			expect(boxAfter).not.toBeNull();
			expect(boxAfter?.x).toBe(boxBefore?.x);
			expect(boxAfter?.width).toBe(boxBefore?.width);
		});

		test("열린 동안 배경 요소가 포커스를 받지 못한다", async ({ page }) => {
			const { trigger, dialog } = await openDialog(page);

			const isBackgroundFocused = await trigger.evaluate((element) => {
				element.focus();
				return document.activeElement === element;
			});
			expect(isBackgroundFocused).toBe(false);

			await expectFocusInside(dialog);
		});
	});
}
