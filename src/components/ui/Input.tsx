import { InputProps } from "@/Types";

export function Input({
	type,
	className,
	name,
	value,
	onChange,
}: InputProps<string | number>) {
	return (
		<input
			type={type}
			className={`${className}  bg-transparent focus:outline-none`}
			name={name}
			value={value}
			onChange={onChange}
		/>
	);
}
