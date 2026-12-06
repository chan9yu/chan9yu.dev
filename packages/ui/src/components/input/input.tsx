import type { InsetInputProps } from "./internal/inset-input";
import { InsetInput } from "./internal/inset-input";
import type { PillInputProps } from "./internal/pill-input";
import { PillInput } from "./internal/pill-input";

export type { InputSize } from "./internal/pill-input";
export type { InsetInputProps, PillInputProps };

export type InputProps = PillInputProps | InsetInputProps;

export function Input(props: InputProps) {
	return props.variant === "inset" ? <InsetInput {...props} /> : <PillInput {...props} />;
}
