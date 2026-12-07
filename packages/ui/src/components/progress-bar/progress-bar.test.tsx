import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { ProgressBar } from "./progress-bar";

test.each([
	[-0.1, 0],
	[1.2, 100]
])("비율이 %s이면 진행률을 %i퍼센트로 제한한다", (value, percent) => {
	render(<ProgressBar label="읽기" value={value} />);
	expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", String(percent));
});
