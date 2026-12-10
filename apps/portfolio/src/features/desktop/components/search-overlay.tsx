import { cn } from "@dev-blog/ui";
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

	const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
		event.preventDefault();
		onClose();
	};

	return (
		<dialog
			ref={dialogRef}
			aria-label={title}
			onCancel={handleCancel}
			style={{ paddingTop: `min(${placement.top}px, 20dvh)` }}
			className={cn(
				"fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden p-0",
				"bg-transparent backdrop:bg-transparent"
			)}
		>
			<div
				aria-hidden
				onClick={onClose}
				className={cn(
					"absolute inset-0 bg-overlay-scrim/32",
					"transition-opacity duration-fast motion-reduce:duration-100 starting:opacity-0"
				)}
			/>
			<div
				className={cn(
					"relative mx-auto flex max-h-full flex-col",
					"transition duration-fast ease-move starting:opacity-0",
					"motion-reduce:duration-100 motion-safe:starting:-translate-y-2"
				)}
				style={{ width: placement.width }}
			>
				<PresentationContext value="window">
					<Content params={params} />
				</PresentationContext>
			</div>
		</dialog>
	);
}
