import preview from "../../../.storybook/preview";
import { Badge } from "./badge";

const meta = preview.meta({
	title: "Components/Badge",
	component: Badge,
	args: {
		children: "12편",
		tone: "gray"
	},
	parameters: {
		docs: {
			description: {
				component: "수치와 상태를 표시한다.<br />중요한 값만 강조하고 클릭 동작은 넣지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Accent = meta.story({
	args: {
		tone: "accent"
	}
});
