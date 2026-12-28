import type { LucideIcon } from "lucide-react";
import { List, Star } from "lucide-react";

import type { ProjectViewId } from "../content/project-views";

export const VIEW_ICONS: Partial<Record<ProjectViewId, LucideIcon>> = {
	all: List,
	featured: Star
};
