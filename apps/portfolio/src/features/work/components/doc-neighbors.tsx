import { usePresentation } from "../../../shared/hooks/use-presentation";
import type { Project } from "../content/projects";
import { DocNeighborLink } from "./doc-neighbor-link";

type DocNeighborsProps = {
	previous: Project | undefined;
	next: Project | undefined;
};

export function DocNeighbors({ previous, next }: DocNeighborsProps) {
	const isScreen = usePresentation() === "screen";

	return (
		<nav
			aria-label="이전 문서와 다음 문서"
			className={isScreen ? "flex flex-col gap-3.5" : "grid grid-cols-2 items-start gap-4 pt-10"}
		>
			{previous && <DocNeighborLink project={previous} label="이전 문서" className="col-start-1" />}
			{next && <DocNeighborLink project={next} label="다음 문서" className="col-start-2" />}
		</nav>
	);
}
