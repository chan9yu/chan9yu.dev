import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Tag } from "./tag";

const meta = preview.meta({
	title: "Components/Tag",
	component: Tag,
	args: {
		children: "React",
		tone: "gray"
	},
	parameters: {
		docs: {
			description: {
				component:
					"글의 주제를 표시한다.<br />이동하는 태그에는 as와 href를 함께 준다.<br />Next 앱에서는 as에 Link를 넘긴다."
			}
		}
	}
});

export const Default = meta.story({
	args: {
		tone: "gray"
	}
});

export const Accent = meta.story({
	args: {
		tone: "accent"
	}
});

export const Link = meta.story({
	args: {
		as: "a",
		onClick: fn(),
		href: "#",
		children: "#React"
	}
});

export const AccentLink = meta.story({
	args: {
		as: "a",
		onClick: fn(),
		href: "#",
		tone: "accent",
		children: "#React"
	}
});
