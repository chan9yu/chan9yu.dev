import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";

import { cn } from "../../utils/cn";
import { buttonStyles } from "../button/buttonStyles";

const ROOT_CLASS = "flex w-full flex-col gap-1.5";

const CONTROL_CLASS = "bg-transparent text-text-primary caret-accent-default outline-none";

const OUTLINE_CLASS =
	"pointer-events-none absolute inset-0 border border-border-control transition-colors peer-focus:border-1.5 peer-focus:border-accent-default peer-aria-invalid:border-1.5 peer-aria-invalid:border-danger";

const SHORTCUT_CLASS =
	"inline-flex shrink-0 items-center rounded-6 border border-border-default px-1.5 font-sans text-key-md text-text-tertiary";

const PILL_SIZE_CLASS = {
	lg: {
		field: "h-12 gap-2 pr-2 pl-5",
		text: "text-small-md",
		icon: "size-4.5 *:size-4.5",
		shortcut: "h-5.5",
		submit: "size-8 px-0 *:size-4",
		error: "pl-5"
	},
	md: {
		field: "h-10 gap-2 pr-1.5 pl-4",
		text: "text-small-md",
		icon: "size-4.5 *:size-4.5",
		shortcut: "h-5.5",
		submit: "size-7 px-0 *:size-3.5",
		error: "pl-4"
	},
	sm: {
		field: "h-8 gap-1.5 pr-1.5 pl-3",
		text: "text-caption-md",
		icon: "size-3.75 *:size-3.75",
		shortcut: "h-5",
		submit: "size-5.5 px-0 *:size-3",
		error: "pl-3"
	}
} as const;

const INSET_FIELD_CLASS =
	"relative flex h-14.5 cursor-text flex-col justify-center gap-px rounded-16 bg-bg-default px-4";

const INSET_CONTROL_CLASS = "peer order-last h-6 w-full text-small-md";

const INSET_LABEL_CLASS =
	"pointer-events-none order-first truncate text-key-md text-text-secondary peer-placeholder-shown:absolute peer-placeholder-shown:inset-x-4 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-small-md peer-placeholder-shown:text-text-tertiary peer-focus:static peer-focus:translate-y-0 peer-focus:text-key-md peer-focus:text-accent-default peer-aria-invalid:text-danger";

export type InputSize = keyof typeof PILL_SIZE_CLASS;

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

type InputDescriptionOptions = {
	id: string | undefined;
	describedBy: string | undefined;
	invalid: boolean | undefined;
	errorMessage: string | undefined;
};

function useInputDescription({ id, describedBy, invalid, errorMessage }: InputDescriptionOptions) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const errorId = `${inputId}-error`;
	const showsError = invalid === true && Boolean(errorMessage);
	const ariaDescribedBy = [describedBy, showsError ? errorId : undefined].filter(Boolean).join(" ");

	return {
		inputId,
		errorId,
		showsError,
		ariaDescribedBy: ariaDescribedBy || undefined
	};
}

function InputError({ id, className, children }: ComponentProps<"p">) {
	return (
		<p id={id} data-slot="input-error" className={cn("text-caption-md text-danger", className)}>
			{children}
		</p>
	);
}

function PillInput({
	variant = "pill",
	size = "lg",
	leadingIcon,
	shortcut,
	submitLabel,
	submitIcon,
	invalid,
	errorMessage,
	className,
	id,
	disabled,
	"aria-describedby": describedBy,
	...props
}: PillInputProps) {
	const description = useInputDescription({ id, describedBy, invalid, errorMessage });
	const sizeClass = PILL_SIZE_CLASS[size];

	return (
		<div data-slot="input" data-variant={variant} data-size={size} className={cn(ROOT_CLASS, className)}>
			<div className={cn("bg-bg-default relative flex items-center rounded-full", sizeClass.field)}>
				{leadingIcon && (
					<span aria-hidden="true" className={cn("text-text-tertiary flex shrink-0", sizeClass.icon)}>
						{leadingIcon}
					</span>
				)}
				<input
					id={description.inputId}
					disabled={disabled}
					aria-invalid={invalid || undefined}
					aria-describedby={description.ariaDescribedBy}
					className={cn("peer placeholder:text-text-tertiary h-full min-w-0 flex-1", CONTROL_CLASS, sizeClass.text)}
					{...props}
				/>
				<span aria-hidden="true" className={cn(OUTLINE_CLASS, "rounded-full")} />
				{shortcut && (
					<kbd aria-hidden="true" className={cn(SHORTCUT_CLASS, sizeClass.shortcut)}>
						{shortcut}
					</kbd>
				)}
				{submitLabel && (
					<button
						type="submit"
						aria-label={submitLabel}
						disabled={disabled}
						className={buttonStyles({ kind: "filled", className: sizeClass.submit })}
					>
						{submitIcon}
					</button>
				)}
			</div>
			{description.showsError && (
				<InputError id={description.errorId} className={sizeClass.error}>
					{errorMessage}
				</InputError>
			)}
		</div>
	);
}

function InsetInput({
	variant,
	label,
	invalid,
	errorMessage,
	className,
	id,
	"aria-describedby": describedBy,
	...props
}: InsetInputProps) {
	const description = useInputDescription({ id, describedBy, invalid, errorMessage });

	return (
		<div data-slot="input" data-variant={variant} className={cn(ROOT_CLASS, className)}>
			<label htmlFor={description.inputId} className={INSET_FIELD_CLASS}>
				<input
					id={description.inputId}
					placeholder=" "
					aria-invalid={invalid || undefined}
					aria-describedby={description.ariaDescribedBy}
					className={cn(INSET_CONTROL_CLASS, CONTROL_CLASS)}
					{...props}
				/>
				<span className={INSET_LABEL_CLASS}>{label}</span>
				<span aria-hidden="true" className={cn(OUTLINE_CLASS, "rounded-16")} />
			</label>
			{description.showsError && (
				<InputError id={description.errorId} className="pl-4">
					{errorMessage}
				</InputError>
			)}
		</div>
	);
}

export function Input(props: InputProps) {
	return props.variant === "inset" ? <InsetInput {...props} /> : <PillInput {...props} />;
}
