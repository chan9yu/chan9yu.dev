import { useState } from "react";
import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Button } from "../button/button";
import { Dialog } from "./dialog";
import { DialogTitle } from "./dialog-title";

const meta = preview.meta({
	title: "Components/Dialog",
	component: Dialog,
	argTypes: {
		children: {
			control: false
		}
	},
	args: {
		open: false,
		onClose: fn(),
		children: (
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: 12,
					width: 420,
					maxWidth: "100%",
					padding: 24,
					borderRadius: 16,
					background: "var(--color-bg-default)"
				}}
			>
				<DialogTitle className="text-h3-sm text-text-primary">검색</DialogTitle>
				<p className="text-small-md text-text-secondary">
					네이티브 dialog의 showModal()로 열린다.
					<br />
					뒤쪽은 막으로 가리고 스크롤을 잠근다.
				</p>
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
					검색 열기
				</Button>
				<Dialog {...args} open={open} onClose={handleClose} />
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
				component: [
					"모달 대화상자.<br />새 대화상자와 시트는 이 컴포넌트로 만든다.",
					"",
					"- 열리면 포커스가 안으로 들어가고 Tab과 Shift+Tab이 밖으로 새지 않는다.<br />닫으면 열었던 요소로 포커스가 돌아간다",
					"- 제목은 `DialogTitle`로 적는다. 대화상자 이름으로 자동으로 이어진다.<br />화면에 제목이 없으면 `sr-only`로 둔다",
					"- ESC와 바깥 클릭으로 닫힌다.<br />안에서 시작한 드래그가 밖에서 끝나도 닫히지 않는다",
					"- 겹쳐 열면 ESC가 맨 위 하나만 닫는다.<br />열린 동안 뒤가 스크롤되지 않는다",
					"- 패널의 폭과 배치는 `panelClassName`으로 정한다.<br />안쪽 내용은 쓰는 쪽이 그린다"
				].join("\n")
			}
		}
	}
});

export const Default = meta.story();
