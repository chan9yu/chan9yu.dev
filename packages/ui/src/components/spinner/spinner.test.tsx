import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Spinner } from "./spinner";

test("이름이 있을 때만 대기 상태를 알린다", () => {
	const { rerender } = render(<Spinner label="불러오는 중" />);
	expect(screen.getByRole("status", { name: "불러오는 중" })).toBeInTheDocument();
	rerender(<Spinner />);
	expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
