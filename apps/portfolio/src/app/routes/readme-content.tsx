import { ReadmePage } from "../../features/readme/components/readme-page";
import { ProductShortcuts } from "../../features/work/components/product-shortcuts";

export function ReadmeContent() {
	return <ReadmePage products={<ProductShortcuts />} />;
}
