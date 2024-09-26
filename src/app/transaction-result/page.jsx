import React from "react";

function TransactionResultPage({ searchParams }) {
	const { status } = searchParams;
	return (
		<div className="flex items-center justify-center">
			<div className="w-[60%] h-[50%] shadow-md ">
				{status === "success" ? (
					<p className="text-5xl text-green-950">TRANSACTION SUCCESS</p>
				) : (
					<p className="text-5xl text-red-500">Transaction failure</p>
				)}
			</div>
		</div>
	);
}

export default TransactionResultPage;
