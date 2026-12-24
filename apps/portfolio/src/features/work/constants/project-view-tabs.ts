import type { LucideIcon } from "lucide-react";
import { Star, Table } from "lucide-react";

import type { ProjectViewId } from "../content/project-views";

export const VIEW_ICONS: Partial<Record<ProjectViewId, LucideIcon>> = {
	all: Table,
	featured: Star
};
