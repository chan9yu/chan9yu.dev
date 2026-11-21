import type { ComponentProps } from "react";

import type { ButtonKind, ButtonSize } from "./button-styles";
import { buttonStyles } from "./button-styles";

export type ButtonProps = ComponentProps<"button"> & {
	kind?: ButtonKind;
	size?: ButtonSize;
};

export function Button({ kind = "filled", size = "lg", type = "button", className, ...props }: ButtonProps) {
	return (
		<button
			type={type}
			data-slot="button"
			data-kind={kind}
			data-size={size}
			className={buttonStyles({ kind, size, className })}
			{...props}
		/>
	);
}
