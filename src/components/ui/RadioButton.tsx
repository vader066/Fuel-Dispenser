import { InputProps, Provider } from "@/Types";

export function RadioButton<T extends string | number>({
	name,
	value,
	onChange,
	className,
	children,
}: InputProps<Provider> & { children?: React.ReactNode }) {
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
