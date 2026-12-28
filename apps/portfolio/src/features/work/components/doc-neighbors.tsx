import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { ProjectDocument } from "../../../shared/types/project-document";
import { DocNeighborLink } from "./doc-neighbor-link";

type DocNeighborsProps = {
	previous: ProjectDocument | undefined;
	next: ProjectDocument | undefined;
};

export function DocNeighbors({ previous, next }: DocNeighborsProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<nav
			aria-label="이전 문서와 다음 문서"
			className={
				isScreen ? "flex flex-col gap-3.5 print:hidden" : "grid grid-cols-2 items-start gap-4 pt-10 print:hidden"
			}
		>
			{previous && <DocNeighborLink project={previous} label="이전 문서" className="col-start-1" />}
			{next && <DocNeighborLink project={next} label="다음 문서" className="col-start-2" />}
		</nav>
	);
}
