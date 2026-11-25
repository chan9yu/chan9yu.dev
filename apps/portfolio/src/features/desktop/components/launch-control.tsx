import type { ReactNode } from "react";
import { Link } from "react-router";

import type { LaunchTarget } from "../../../shared/types/layout";

export type OpenWindowHandler = (appId: Extract<LaunchTarget, { kind: "window" }>["appId"]) => void;

type LaunchControlProps = {
	target: LaunchTarget;
	label?: string;
	current?: boolean;
	className: string;
	toRouteHref: (to: string) => string;
	onOpenWindow: OpenWindowHandler;
	children: ReactNode;
};

export function LaunchControl({
	target,
	label,
	current,
	className,
	toRouteHref,
	onOpenWindow,
	children
}: LaunchControlProps) {
	switch (target.kind) {
		case "route":
			return (
				<Link
					to={toRouteHref(target.to)}
					aria-label={label}
					aria-current={current ? "page" : undefined}
					className={className}
				>
					{children}
				</Link>
			);
		case "window": {
			const handleClick = () => onOpenWindow(target.appId);

			return (
				<button type="button" aria-label={label} onClick={handleClick} className={className}>
					{children}
				</button>
			);
		}
		case "external":
			return (
				<a
					href={target.href}
					target={target.newTab ? "_blank" : undefined}
					rel={target.newTab ? "noreferrer" : undefined}
					aria-label={label}
					className={className}
				>
					{children}
				</a>
			);
		case "unavailable":
			return (
				<button type="button" disabled aria-label={label} className={className}>
					{children}
				</button>
			);
	}
}
