import type { VariantProps } from "tailwind-variants";

import { tv } from "../../utils/cn";

const skeleton = tv({
	base: "w-full bg-bg-muted",
	variants: {
		kind: {
			line: "h-3 rounded-6",
			title: "h-5.5 rounded-8",
			thumbnail: "aspect-video rounded-12"
		}
	}
});

export type SkeletonProps = {
	kind: NonNullable<VariantProps<typeof skeleton>["kind"]> | "card";
};

export function Skeleton({ kind }: SkeletonProps) {
	if (kind !== "card") {
		return <div aria-hidden className={skeleton({ kind })} />;
	}

	return (
		<div aria-hidden className="w-full overflow-hidden rounded-16 border border-border-subtle">
			<div className="aspect-video bg-bg-muted" />
			<div className="flex flex-col gap-2.5 p-4.5">
				<div className="h-4.5 rounded-6 bg-bg-muted" />
				<div className={skeleton({ kind: "line" })} />
				<div className={skeleton({ kind: "line" })} />
				<div className={skeleton({ kind: "line" })} />
			</div>
		</div>
	);
}
