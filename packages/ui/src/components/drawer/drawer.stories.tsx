import { useState } from "react";
import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Button } from "../button/button";
import { Drawer } from "./drawer";

const meta = preview.meta({
	title: "Components/Drawer",
	component: Drawer,
	argTypes: {
		children: {
			control: false
		}
	},
	args: {
		open: false,
		onClose: fn(),
		side: "bottom",
		"aria-labelledby": "drawer-story-title",
		children: (
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: 12,
					minWidth: 288,
					maxWidth: "100%",
					padding: 24
				}}
			>
				<h2 id="drawer-story-title" className="text-h3-sm text-text-primary">
					목차
				</h2>
				<p className="text-small-md text-text-secondary">화면 가장자리에서 밀려 나오는 Dialog다.</p>
				<form method="dialog">
					<Button type="submit" size="sm" kind="gray">
						닫기
					</Button>
				</form>
			</div>
		)
	},
	render: function Render(args) {
		const [open, setOpen] = useState(args.open);

		const handleOpen = () => {
			setOpen(true);
		};

		const handleClose = () => {
			args.onClose();
			setOpen(false);
		};

		return (
			<>
				<Button onClick={handleOpen} size="md">
					목차 열기
				</Button>
				<Drawer {...args} open={open} onClose={handleClose} />
			</>
		);
	},
	parameters: {
		docs: {
			story: {
				inline: false,
				height: "360px"
			},
			description: {
				component:
					"화면 가장자리에서 밀려 나오는 대화상자다.<br />Dialog의 접근성 동작을 그대로 쓰고 `side`로 방향만 정한다.<br />아래(`bottom`)는 1024 미만의 목차 시트, 오른쪽(`right`)은 모바일 메뉴에 쓴다."
			}
		}
	}
});

export const Bottom = meta.story();

export const Right = meta.story({
	args: {
		side: "right"
	}
});
