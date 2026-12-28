import { ReadmePage } from "../../features/readme/components/readme-page";
import { SideShortcuts } from "../../features/side-projects/components/side-shortcuts";
import { ProductShortcuts } from "../../features/work/components/product-shortcuts";

export function ReadmeContent() {
	return <ReadmePage products={<ProductShortcuts />} sideProjects={<SideShortcuts />} />;
}
