import preview from "../../../.storybook/preview";
import { Skeleton } from "./skeleton";

const meta = preview.meta({
	title: "Components/Skeleton",
	component: Skeleton,
	args: {
		kind: "line"
	},
	render: function Render(args) {
		if (args.kind === "thumbnail" || args.kind === "card") {
			return (
				<div style={{ maxWidth: 320 }}>
					<Skeleton {...args} />
				</div>
			);
		}

		return <Skeleton {...args} />;
	},
	parameters: {
		docs: {
			description: {
				component: "내용의 자리를 미리 보여 준다.<br />실제 배치에 맞추고 오류 상태에 쓰지 않는다."
			}
		}
	}
});

export const Default = meta.story();

export const Title = meta.story({
	args: {
		kind: "title"
	}
});

export const Thumbnail = meta.story({
	args: {
		kind: "thumbnail"
	}
});

export const Card = meta.story({
	args: {
		kind: "card"
	}
});
