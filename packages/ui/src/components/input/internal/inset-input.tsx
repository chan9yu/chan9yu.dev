import { cn } from "../../../utils/cn";
import { InputError } from "./input-error";
import { type InputFieldProps, useInputField } from "./use-input-field";

export type InsetInputProps = Omit<InputFieldProps, "placeholder"> & {
	variant: "inset";
	label: string;
};

export function InsetInput({ variant, label, className, ...props }: InsetInputProps) {
	const { inputProps, errorId, error } = useInputField(props);

	return (
		<div data-slot="input" data-variant={variant} className={cn("flex w-full flex-col gap-1.5", className)}>
			<label
				htmlFor={inputProps.id}
				className="relative flex h-14.5 cursor-text flex-col justify-center gap-px rounded-16 bg-bg-default px-4"
			>
				<input
					{...inputProps}
					placeholder=" "
					className={cn(
						"peer order-last h-6 w-full bg-transparent",
						"text-small-md text-text-primary",
						"caret-accent-default outline-none"
					)}
				/>
				<span
					className={cn(
						"pointer-events-none order-first w-full origin-left truncate text-key-md text-text-secondary",
						"peer-placeholder-shown:w-4/5 peer-placeholder-shown:translate-y-3 peer-placeholder-shown:scale-125",
						"peer-placeholder-shown:text-text-tertiary peer-focus:text-accent-default peer-aria-invalid:text-danger",
						"peer-focus:w-full peer-focus:translate-y-0 peer-focus:scale-100",
						"motion-safe:transition motion-safe:duration-fast motion-safe:ease-out"
					)}
				>
					{label}
				</span>
				<span
					aria-hidden="true"
					className={cn(
						"absolute inset-0",
						"rounded-16 border border-border-control",
						"pointer-events-none transition-colors peer-focus:border-1.5 peer-focus:border-accent-default",
						"peer-focus-visible:control-focus peer-aria-invalid:border-1.5 peer-aria-invalid:border-danger peer-aria-invalid:outline-danger"
					)}
				/>
			</label>
			<InputError id={errorId} message={error} className="pl-4 text-caption-md text-danger" />
		</div>
	);
}
