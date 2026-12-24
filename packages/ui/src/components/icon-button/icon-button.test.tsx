import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { IconButton } from "./icon-button";

test("아이콘 대신 label을 버튼 이름으로 알린다", () => {
	render(
		<IconButton
			label="검색 열기"
			icon={
				<svg>
					<title>돋보기</title>
				</svg>
			}
		/>
	);
	expect(screen.getByRole("button")).toHaveAccessibleName("검색 열기");
});
