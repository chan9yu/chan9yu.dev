import type { ReactNode } from "react";

import type { SectionHeading } from "../content/projects";

export type OutlinedSection = SectionHeading & {
	content: ReactNode;
};
