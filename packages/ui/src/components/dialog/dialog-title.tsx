"use client";

import type { ComponentProps } from "react";

import { useDialogTitleId } from "./internal/use-dialog-title-id";

export type DialogTitleProps = Omit<ComponentProps<"h2">, "id">;

export function DialogTitle(props: DialogTitleProps) {
	const titleId = useDialogTitleId();

	return <h2 id={titleId} {...props} />;
}
