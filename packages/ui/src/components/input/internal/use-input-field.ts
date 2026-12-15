import { type ComponentProps, useId } from "react";

export type InputFieldProps = Omit<ComponentProps<"input">, "size" | "className" | "aria-invalid"> & {
	isInvalid?: boolean;
	errorMessage?: string;
	className?: string;
};

export function useInputField({
	id,
	isInvalid,
	errorMessage,
	"aria-describedby": describedBy,
	...props
}: Omit<InputFieldProps, "className">) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const errorId = `${inputId}-error`;
	const error = isInvalid ? errorMessage : undefined;

	return {
		inputProps: {
			...props,
			id: inputId,
			"aria-invalid": isInvalid || undefined,
			"aria-describedby": [describedBy, error && errorId].filter(Boolean).join(" ") || undefined
		},
		errorId,
		error
	};
}
