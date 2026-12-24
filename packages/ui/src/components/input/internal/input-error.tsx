type InputErrorProps = {
	id: string;
	message: string | undefined;
	className: string;
};

export function InputError({ id, message, className }: InputErrorProps) {
	if (!message) {
		return null;
	}

	return (
		<p id={id} data-slot="input-error" className={className}>
			{message}
		</p>
	);
}
