import type { ReactNode } from "react";

export type InputSize = "lg" | "md" | "sm";

type WithSubmitProps = {
	submitLabel: string;
	submitIcon: ReactNode;
};

type WithoutSubmitProps = {
	submitLabel?: never;
	submitIcon?: never;
};

export type SubmitProps = WithSubmitProps | WithoutSubmitProps;
