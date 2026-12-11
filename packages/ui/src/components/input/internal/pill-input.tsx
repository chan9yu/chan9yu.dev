import type { ReactNode } from "react";
import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/cn";
import { InputError } from "./input-error";
import { type InputFieldProps, useInputField } from "./use-input-field";

const pillInput = tv({
	slots: {
		root: "flex w-full flex-col gap-1.5",
		field: "relative flex items-center rounded-full bg-bg-default",
		icon: "flex shrink-0 text-text-tertiary",
		control: [
			"peer h-full min-w-0 flex-1",
			"bg-transparent text-text-primary",
			"caret-accent-default outline-none placeholder:text-text-tertiary"
		],
		outline: [
			"absolute inset-0",
			"rounded-full border border-border-control",
			"pointer-events-none transition-colors peer-focus:border-1.5 peer-focus:border-accent-default",
			"peer-focus-visible:control-focus peer-aria-invalid:border-1.5 peer-aria-invalid:border-danger peer-aria-invalid:outline-danger"
		],
		shortcut: [
			"inline-flex shrink-0 items-center px-1.5",
			"rounded-6 border border-border-default",
			"font-sans text-key-md text-text-tertiary"
		],
		submit: [
			"inline-flex shrink-0 items-center justify-center gap-2",
			"rounded-full bg-accent-default",
			"text-label-lg whitespace-nowrap text-accent-foreground",
			"cursor-pointer transition-colors hover:bg-accent-hover focus-visible:control-focus",
			"active:bg-accent-default active:opacity-70 disabled:pointer-events-none disabled:opacity-35"
		],
		error: "text-caption-md text-danger"
	},
	variants: {
		size: {
			lg: {
				field: "h-12 gap-2 pr-2 pl-5",
				control: "text-small-md",
				icon: "size-4.5 *:size-4.5",
				shortcut: "h-5.5",
				submit: "size-8 px-0 *:size-4",
				error: "pl-5"
			},
			md: {
				field: "h-10 gap-2 pr-1.5 pl-4",
				control: "text-small-md",
				icon: "size-4.5 *:size-4.5",
				shortcut: "h-5.5",
				submit: "size-7 px-0 *:size-3.5",
				error: "pl-4"
			},
			sm: {
				field: "h-8 gap-1.5 pr-1.5 pl-3",
				control: "text-caption-md",
				icon: "size-3.75 *:size-3.75",
				shortcut: "h-5",
				submit: "size-5.5 px-0 *:size-3",
				error: "pl-3"
			}
		}
	},
	defaultVariants: { size: "lg" }
});

export type InputSize = NonNullable<VariantProps<typeof pillInput>["size"]>;

type WithSubmitProps = {
	submitLabel: string;
	submitIcon: ReactNode;
};

type WithoutSubmitProps = {
	submitLabel?: never;
	submitIcon?: never;
};

type SubmitProps = WithSubmitProps | WithoutSubmitProps;

export type PillInputProps = InputFieldProps &
	SubmitProps & {
		variant?: "pill";
		size?: InputSize;
		leadingIcon?: ReactNode;
		shortcut?: string;
	};

export function PillInput({
	variant = "pill",
	size = "lg",
	leadingIcon,
	shortcut,
	submitLabel,
	submitIcon,
	className,
	...props
}: PillInputProps) {
	const styles = pillInput({ size });
	const { inputProps, errorId, error } = useInputField(props);

	return (
		<div data-slot="input" data-variant={variant} data-size={size} className={styles.root({ className })}>
			<div className={styles.field()}>
				{leadingIcon && (
					<span aria-hidden="true" className={styles.icon()}>
						{leadingIcon}
					</span>
				)}
				<input {...inputProps} className={styles.control()} />
				<span aria-hidden="true" className={styles.outline()} />
				{shortcut && (
					<kbd aria-hidden="true" className={styles.shortcut()}>
						{shortcut}
					</kbd>
				)}
				{submitLabel && (
					<button type="submit" aria-label={submitLabel} disabled={inputProps.disabled} className={styles.submit()}>
						{submitIcon}
					</button>
				)}
			</div>
			<InputError id={errorId} message={error} className={styles.error()} />
		</div>
	);
}
