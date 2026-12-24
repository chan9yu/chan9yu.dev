import { Check } from "lucide-react";
import { useState } from "react";

import preview from "../../../.storybook/preview";
import { Button } from "../button/button";
import { Toast } from "./toast";

const meta = preview.meta({
	title: "Components/Toast",
	component: Toast,
	argTypes: {
		icon: {
			control: false
		}
	},
	args: {
		open: true,
		message: "링크를 복사했습니다.",
		icon: <Check nonScalingStroke />
	},
	parameters: {
		docs: {
			description: {
				component: "짧은 결과를 알린다.<br />알림 영역은 유지하고 필수 안내를 잠깐만 띄우지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Interactive = meta.story({
	args: {
		open: false
	},
	render: function Render(args) {
		const [open, setOpen] = useState(args.open);

		const handleToggle = () => {
			setOpen(!open);
		};

		return (
			<div style={{ display: "grid", justifyItems: "start", gap: 16 }}>
				<Button size="md" onClick={handleToggle}>
					{open ? "토스트 닫기" : "토스트 열기"}
				</Button>
				<Toast {...args} open={open} />
			</div>
		);
	}
});

export const WithoutIcon = meta.story({
	args: {
		icon: undefined
	}
});
