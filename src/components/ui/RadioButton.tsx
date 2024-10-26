import { InputProps } from "@/Types";

export function RadioButton({
	name,
	value,
	onChange,
	className,
	children,
}: InputProps & { children?: React.ReactNode }) {
	return (
		<label className={className}>
			<input
				type="radio"
				name={name}
				value={value}
				onChange={onChange}
				className="peer hidden"
			/>
			{children}
		</label>
	);
}
