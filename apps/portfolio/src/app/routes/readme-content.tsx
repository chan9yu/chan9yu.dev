import { ReadmePage } from "../../features/readme/components/readme-page";
import { ReadmeWidget } from "../../features/readme/components/readme-widget";
import { HomeWidgetProjectLinks, ProductShortcuts } from "../../features/work/components/product-shortcuts";
import type { WidgetContentProps } from "../../shared/types/layout";

export function ReadmeContent() {
	return <ReadmePage products={<ProductShortcuts />} />;
}

export function ReadmeHomeWidget({ size }: WidgetContentProps) {
	return <ReadmeWidget size={size} projects={<HomeWidgetProjectLinks />} />;
}
