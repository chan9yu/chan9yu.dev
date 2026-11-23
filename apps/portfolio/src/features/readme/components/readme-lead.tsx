import { Fragment } from "react";

import { formatCareerLength } from "../../../shared/lib/career";
import { profile } from "../../../shared/lib/profile";
import { readme } from "../content/readme";

const careerLength = formatCareerLength(profile.joined, new Date());

function CareerLength() {
	return careerLength;
}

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
