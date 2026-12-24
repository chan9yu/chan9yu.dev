import { Mail, Search } from "lucide-react";
import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
	title: "Components/Button",
	component: Button,
	argTypes: {
		leadingIcon: {
			control: false
		}
	},
	args: {
		onClick: fn(),
		children: "다시 시도",
		kind: "filled",
		size: "lg"
	},
	parameters: {
		docs: {
			description: {
				component: [
					"누르면 일이 일어나는 곳에 쓴다.<br />알약 모양이고 테두리가 없다.",
					"",
					"- 한 화면에 `filled`는 하나만 둔다.<br />나머지는 `tinted`, `gray`, `plain`으로 무게를 낮춘다",
					'- 주소로 이동할 때는 `as="a"`와 `href`를 함께 쓰거나 `as={Link}`로 링크 컴포넌트를 넘긴다',
					"- `className`은 받지 않는다.<br />모양에 맞춰 `kind`와 `size`를 고른다"
				].join("\n")
			}
		}
	}
});

export const Filled = meta.story({
	args: {
		kind: "filled"
	}
});

export const Tinted = meta.story({
	args: {
		kind: "tinted"
	}
});

export const Gray = meta.story({
	args: {
		kind: "gray"
	}
});

export const Plain = meta.story({
	args: {
		kind: "plain"
	}
});

export const Medium = meta.story({
	args: {
		size: "md"
	}
});

export const Small = meta.story({
	args: {
		size: "sm"
	}
});

export const Disabled = meta.story({
	args: {
		disabled: true
	}
});

export const LeadingIcon = meta.story({
	args: {
		leadingIcon: <Search nonScalingStroke />,
		children: "검색"
	}
});

export const Loading = meta.story({
	args: {
		isLoading: true,
		children: "저장"
	}
});

export const Link = meta.story({
	args: {
		as: "a",
		href: "#",
		children: "전체 포스트 보기",
		size: "md"
	}
});

export const GrayLink = meta.story({
	args: {
		as: "a",
		href: "#",
		children: "전체 포스트 보기",
		kind: "gray",
		size: "md"
	}
});

export const MailLink = meta.story({
	args: {
		as: "a",
		href: "mailto:hello@example.com",
		kind: "gray",
		size: "md",
		children: "메일 보내기",
		leadingIcon: <Mail nonScalingStroke />
	}
});
