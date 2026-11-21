import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";

import type { InputSize } from "./input-styles";
import { insetInputStyles, pillInputStyles } from "./input-styles";

type NativeInputProps = Omit<ComponentProps<"input">, "size" | "className" | "aria-invalid">;

type InputStateProps = {
	invalid?: boolean;
	errorMessage?: string;
	className?: string;
};

type SubmitProps = { submitLabel: string; submitIcon: ReactNode } | { submitLabel?: never; submitIcon?: never };

export type PillInputProps = NativeInputProps &
	InputStateProps &
	SubmitProps & {
		variant?: "pill";
		size?: InputSize;
		leadingIcon?: ReactNode;
		shortcut?: string;
	};

export type InsetInputProps = Omit<NativeInputProps, "placeholder"> &
	InputStateProps & {
		variant: "inset";
		label: string;
	};

export type InputProps = PillInputProps | InsetInputProps;

function useInputField(
	{ id, invalid, errorMessage, "aria-describedby": describedBy, ...props }: NativeInputProps & InputStateProps,
	errorClassName: string
) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const errorId = `${inputId}-error`;
	const error = invalid && errorMessage;

	return {
		inputProps: {
			...props,
			id: inputId,
			"aria-invalid": invalid || undefined,
			"aria-describedby": [describedBy, error && errorId].filter(Boolean).join(" ") || undefined
		},
		error: error && (
			<p id={errorId} data-slot="input-error" className={errorClassName}>
				{error}
			</p>
		)
	};
}

function PillInput({
	variant = "pill",
	size = "lg",
	leadingIcon,
	shortcut,
	submitLabel,
	submitIcon,
	className,
	...props
}: PillInputProps) {
	const styles = pillInputStyles(size, className);
	const { inputProps, error } = useInputField(props, styles.error);

	return (
		<div data-slot="input" data-variant={variant} data-size={size} className={styles.root}>
			<div className={styles.field}>
				{leadingIcon && (
					<span aria-hidden="true" className={styles.icon}>
						{leadingIcon}
					</span>
				)}
				<input {...inputProps} className={styles.control} />
				<span aria-hidden="true" className={styles.outline} />
				{shortcut && (
					<kbd aria-hidden="true" className={styles.shortcut}>
						{shortcut}
					</kbd>
				)}
				{submitLabel && (
					<button type="submit" aria-label={submitLabel} disabled={inputProps.disabled} className={styles.submit}>
						{submitIcon}
					</button>
				)}
			</div>
			{error}
		</div>
	);
}

function InsetInput({ variant, label, className, ...props }: InsetInputProps) {
	const styles = insetInputStyles(className);
	const { inputProps, error } = useInputField(props, styles.error);

	return (
		<div data-slot="input" data-variant={variant} className={styles.root}>
			<label htmlFor={inputProps.id} className={styles.field}>
				<input {...inputProps} placeholder=" " className={styles.control} />
				<span className={styles.label}>{label}</span>
				<span aria-hidden="true" className={styles.outline} />
			</label>
			{error}
		</div>
	);
}

export function Input(props: InputProps) {
	return props.variant === "inset" ? <InsetInput {...props} /> : <PillInput {...props} />;
}
