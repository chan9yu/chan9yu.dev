import { ArrowRight, Search } from "lucide-react";
import type { SubmitEvent } from "react";
import { fn } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Input } from "./input";

const INPUT_ARG_TYPES = {
	onChange: { control: false },
	leadingIcon: { control: false },
	submitIcon: { control: false }
} as const;

const meta = preview.meta({
	title: "Components/Input",
	component: Input,
	argTypes: INPUT_ARG_TYPES,
	args: { onChange: fn() },
	parameters: {
		docs: {
			description: {
				component:
					"검색과 짧은 값 입력에 쓴다.<br />검색 칸에는 접근 가능한 이름을 주고 자리 표시 문구로 레이블을 대신하지 않는다."
			}
		}
	}
});

export const Pill = meta.story({
	args: {
		variant: "pill",
		size: "lg",
		"aria-label": "검색",
		placeholder: "검색어 입력"
	}
});

export const Medium = meta.story({
	args: {
		variant: "pill",
		size: "md",
		"aria-label": "검색",
		placeholder: "검색어 입력"
	}
});

export const Small = meta.story({
	args: {
		variant: "pill",
		size: "sm",
		"aria-label": "검색",
		placeholder: "검색어 입력"
	}
});

export const Inset = meta.story({
	args: {
		variant: "inset",
		label: "이름"
	}
});

export const Invalid = meta.story({
	args: {
		variant: "inset",
		label: "이름",
		isInvalid: true,
		errorMessage: "이름을 입력해 주세요."
	}
});

const onSearch = fn().mockName("onSearch");

export const SearchField = meta.story({
	args: {
		variant: "pill",
		"aria-label": "포스트 검색",
		placeholder: "제목, 설명, 태그 검색",
		leadingIcon: <Search nonScalingStroke />,
		shortcut: "Ctrl K",
		submitLabel: "검색",
		submitIcon: <ArrowRight nonScalingStroke />,
		name: "query"
	},
	render: function Render(args) {
		const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
			event.preventDefault();
			onSearch(new FormData(event.currentTarget).get("query"));
		};

		return (
			<form role="search" onSubmit={handleSubmit}>
				<Input {...args} />
			</form>
		);
	}
});
