import { cn } from "@dev-blog/ui";
import { AlertCircle, CheckCircle, Info, TriangleAlert } from "lucide-react";
import type { ComponentProps } from "react";

type CalloutVariant = "info" | "tip" | "warning" | "danger";

type CalloutProps = ComponentProps<"aside"> & {
	variant?: CalloutVariant;
	title?: string;
};

const ICON_MAP = {
	info: Info,
	tip: CheckCircle,
	warning: TriangleAlert,
	danger: AlertCircle
} as const;

const VARIANT_STYLES: Record<CalloutVariant, string> = {
	info: "text-accent-default",
	tip: "text-success",
	warning: "text-warning",
	danger: "text-danger"
};

export function Callout({ variant = "info", title, children, className, ...rest }: CalloutProps) {
	const Icon = ICON_MAP[variant];
	return (
		<aside
			role="note"
			className={cn("my-6 flex gap-3 rounded-12 bg-bg-subtle p-4 text-text-primary", className)}
			{...rest}
		>
			<Icon className={cn("mt-1 size-4.5 shrink-0", VARIANT_STYLES[variant])} aria-hidden />
			<div className="min-w-0 flex-1 space-y-1">
				{title && <p className="text-body-strong">{title}</p>}
				<div className="text-body-md">{children}</div>
			</div>
		</aside>
	);
}
