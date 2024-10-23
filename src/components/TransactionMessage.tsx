import { FaCheck, FaTimes } from "react-icons/fa";

export function TransactionSuccess() {
	return (
		<div className="contents">
			<div className="flex bg-blue-100 h-48 w-48 rounded-full justify-center items-center mb-10">
				<FaCheck className="inline md:text-7xl text-7xl text-blue-500" />
			</div>
			<p className="md:text-5xl text-3xl text-green-500 font-bold text-center mb-6">
				Successful!
			</p>
		</div>
	);
}

export function TransactionFaliure() {
	return (
		<div className="contents">
			<div className="flex bg-red-100 h-48 w-48 rounded-full justify-center items-center mb-10">
				<FaTimes className="inline md:text-7xl text-7xl text-black" />
			</div>
			<p className="md:text-5xl text-3xl text-red-500 font-bold text-center mb-6">
				Failed!
			</p>
		</div>
	);
}
