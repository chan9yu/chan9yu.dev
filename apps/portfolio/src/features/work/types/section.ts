import type { ReactNode } from "react";

import type { SectionHeading } from "../../../shared/types/project-document";

export type OutlinedSection = SectionHeading & {
	content: ReactNode;
};
