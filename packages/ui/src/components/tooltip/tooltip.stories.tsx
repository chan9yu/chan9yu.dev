import preview from "../../../.storybook/preview";
import { Button } from "../button/button";
import { Tooltip } from "./tooltip";

const meta = preview.meta({
	title: "Components/Tooltip",
	component: Tooltip,
	argTypes: {
		children: {
			control: false
		}
	},
	args: {
		children: (
			<Button kind="gray" size="sm">
				복사
			</Button>
		),
		message: "글 주소 복사",
		placement: "top"
	},
	play: async ({ canvas, userEvent }) => {
		await userEvent.hover(canvas.getByRole("button", { name: "복사" }));
	},
	decorators: [
		function WithSpace(Story) {
			return (
				<div style={{ paddingBlock: 56 }}>
					<Story />
				</div>
			);
		}
	],
	parameters: {
		layout: "centered",
		docs: {
			story: {
				autoplay: true
			},
			description: {
				component:
					"초점 가능한 요소에 보충 설명을 붙인다.<br />짧은 문장을 쓰고 필수 안내나 링크를 넣지 않는다.<br />마우스를 올리면 0.5초 뒤에, 키보드 초점이 오면 바로 열린다.<br />위쪽에 자리가 없으면 아래로 뒤집히고, 부모의 overflow에 잘리지 않는다(Popover API와 CSS 앵커 위치)."
			}
		}
	}
});

export const Default = meta.story();

export const Bottom = meta.story({
	args: {
		placement: "bottom"
	}
});
