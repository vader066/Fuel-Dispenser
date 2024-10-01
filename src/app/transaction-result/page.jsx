"use client";
import React from "react";
import { FaCheck, FaTimes, FaTimesCircle } from "react-icons/fa";

function TransactionResultPage({ searchParams }) {
	const { status } = searchParams;
	return (
		<div className="flex justify-center bg-white">
			<div className="flex flex-col w-full justify-center items-center bg-white pt-0">
				<p className="text-blue-500 text-3xl font-bold mb-32">Confirmation</p>
				{status === "success" ? (
					<div className="contents">
						<div className="flex bg-blue-100 h-48 w-48 rounded-full justify-center items-center mb-10">
							<FaCheck className="inline md:text-7xl text-7xl text-blue-500" />
						</div>
						<p className="md:text-5xl text-3xl text-green-500 font-bold text-center mb-6">
							Successful!
						</p>
					</div>
				) : (
					<div className="contents">
						<div className="flex bg-red-100 h-48 w-48 rounded-full justify-center items-center mb-10">
							<FaTimes className="inline md:text-7xl text-7xl text-black" />
						</div>
						<p className="md:text-5xl text-3xl text-red-500 font-bold text-center mb-6">
							Failed!
						</p>
					</div>
				)}
				<p className="w-[60%] text-slate-500 mb-2 text-center text-lg">
					Your order number is{" "}
					<span className="text-blue-500 font-bold">#233566</span>
				</p>
				<p className="w-[60%] text-slate-500 text-center text-lg mb-28">
					You'll recieve a purchase confirmation mail shortly
				</p>
				<a
					href="/"
					className="h-14 w-48 rounded-[2rem] bg-blue-400 text-white text-lg flex items-center justify-center"
				>
					Purchase More
				</a>
			</div>
		</div>
	);
}

export default TransactionResultPage;
