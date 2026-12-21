import { AlertCircle, CheckCircle, Info, TriangleAlert } from "lucide-react";

export const ICON_MAP = {
	info: Info,
	tip: CheckCircle,
	warning: TriangleAlert,
	danger: AlertCircle
} as const;
