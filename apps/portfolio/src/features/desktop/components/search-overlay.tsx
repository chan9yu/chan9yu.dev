import type { ComponentType, SyntheticEvent } from "react";
import { useEffect, useRef } from "react";

import { PresentationContext } from "../../../shared/lib/presentation";
import type { AppContentProps, AppParams, DesktopPresentation } from "../../../shared/types/app";

type SearchOverlayProps = {
	title: string;
	placement: Extract<DesktopPresentation, { kind: "palette" }>;
	Content: ComponentType<AppContentProps>;
	params: AppParams;
	onClose: () => void;
};

export function SearchOverlay({ title, placement, Content, params, onClose }: SearchOverlayProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (dialog === null) {
			throw new Error("검색 덮개 dialog가 그려지기 전에 열려 했다");
		}

		dialog.showModal();
		return () => dialog.close();
	}, []);

	function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
		event.preventDefault();
		onClose();
	}

	return (
		<dialog
			ref={dialogRef}
			aria-label={title}
			onCancel={handleCancel}
			style={{ paddingTop: `min(${placement.top}px, 20dvh)` }}
			className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
		>
			<div
				aria-hidden
				onClick={onClose}
				className="bg-overlay-scrim/32 duration-fast absolute inset-0 transition-opacity motion-reduce:duration-100 starting:opacity-0"
			/>
			<div
				className="duration-fast ease-move relative mx-auto flex max-h-full flex-col transition motion-reduce:duration-100 starting:opacity-0 motion-safe:starting:-translate-y-2"
				style={{ width: placement.width }}
			>
				<PresentationContext value="window">
					<Content params={params} />
				</PresentationContext>
			</div>
		</dialog>
	);
}
