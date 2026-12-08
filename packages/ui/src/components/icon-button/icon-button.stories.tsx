import { Search } from "lucide-react";
import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { IconButton } from "./icon-button";

const meta = preview.meta({
	title: "Components/IconButton",
	component: IconButton,
	argTypes: {
		icon: {
			control: false
		}
	},
	args: {
		onClick: fn(),
		label: "검색 열기",
		icon: <Search nonScalingStroke />
	},
	parameters: {
		docs: {
			description: {
				component: "좁은 도구 모음에 쓴다.<br />이름을 주고 아이콘에만 뜻을 맡기지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Disabled = meta.story({
	args: {
		disabled: true
	}
});
