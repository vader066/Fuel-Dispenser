import React from "react";
import {
	FaCheckCircle,
	FaCross,
	FaStopCircle,
	FaTimesCircle,
	FaXing,
} from "react-icons/fa";

function TransactionResultPage({ searchParams }) {
	const { status } = searchParams;
	return (
		<div className="flex h-screen items-center justify-center bg-slate-100">
			<div className="flex flex-col w-[60%] h-[50%] shadow-xl justify-center items-center rounded-md bg-white">
				{status === "success" ? (
					<div className="flex flex-col justify-center items-center gap-5">
						<FaCheckCircle className="inline text-7xl text-green-500" />
						<p className="text-5xl text-green-500 font-bold">
							Transaction Success!
						</p>
					</div>
				) : (
					<div className="flex flex-col justify-center items-center gap-5">
						<FaTimesCircle className="inline text-7xl text-red-500" />
						<p className="text-5xl text-red-500 font-bold">
							Transaction Failure!
						</p>
					</div>
				)}
			</div>
		</div>
	);
}

export default TransactionResultPage;
