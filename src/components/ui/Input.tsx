import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...rest }: InputProps) {
	return (
		<input
			{...rest}
			className={`${className} bg-transparent focus:outline-none`}
		/>
	);
}
