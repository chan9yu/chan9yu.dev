import preview from "../../../.storybook/preview";
import { Spinner } from "./spinner";

const meta = preview.meta({
	title: "Components/Spinner",
	component: Spinner,
	args: {
		label: "불러오는 중",
		size: "sm"
	},
	parameters: {
		docs: {
			description: {
				component: "대기 상태를 표시한다.<br />단독 사용 시 이름을 주고 버튼에서는 안내를 반복하지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Medium = meta.story({
	args: {
		size: "md"
	}
});

export const Decorative = meta.story({
	args: {
		label: undefined,
		shouldInheritColor: true
	}
});
