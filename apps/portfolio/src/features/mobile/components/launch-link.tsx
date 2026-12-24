import type { PropsWithChildren } from "react";
import { Link } from "react-router";

import type { LaunchTarget } from "../../../shared/types/layout";

type LaunchLinkProps = PropsWithChildren<{
	launch: LaunchTarget;
	label?: string;
	className: string;
}>;

export function LaunchLink({ launch, label, className, children }: LaunchLinkProps) {
	switch (launch.kind) {
		case "route":
			return (
				<Link to={launch.to} aria-label={label} className={className}>
					{children}
				</Link>
			);
		case "external":
			return (
				<a
					href={launch.href}
					target={launch.newTab ? "_blank" : undefined}
					rel={launch.newTab ? "noreferrer" : undefined}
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
		case "window":
			throw new Error(
				`모바일 홈은 주소 없는 창(${launch.appId})을 열 수 없다. 홈 배치 목록은 route, external, unavailable만 쓴다`
			);
	}
}
