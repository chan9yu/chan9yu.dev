import { Fragment } from "react";

import { readme } from "../content/readme";
import { CareerLength } from "./career-length";

type ReadmeLeadProps = {
	className: string;
};

export function ReadmeLead({ className }: ReadmeLeadProps) {
	return (
		<p className={className}>
			<readme.Lead components={{ p: Fragment, CareerLength }} />
		</p>
	);
}
