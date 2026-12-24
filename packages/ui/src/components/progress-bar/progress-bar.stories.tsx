import preview from "../../../.storybook/preview";
import { ProgressBar } from "./progress-bar";

const meta = preview.meta({
	title: "Components/ProgressBar",
	component: ProgressBar,
	args: {
		label: "읽기 진행률",
		value: 0.45
	},
	parameters: {
		docs: {
			description: {
				component: "진행 정도를 나타낸다.<br />비율을 전달하고 끝을 모르는 대기에 쓰지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Start = meta.story({
	args: {
		value: 0
	}
});

export const Complete = meta.story({
	args: {
		value: 1
	}
});
