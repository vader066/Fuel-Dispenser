"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { FaDatabase } from "react-icons/fa";
import { useState } from "react";

function Home() {
	// const [formData, setFormData] = useState({});

	const submitForm = async (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const payload = Object.fromEntries(formData);

		const response = await fetch("/handleform", {
			method: "POST",
			headers: {
				"content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		if (response.ok) {
			const data = await response.json();
			console.log(data.message);
		} else {
			console.error("Error submitting form");
		}

		// console.log(payload);
	};

	return (
		<div className="flex flex-col">
			<Navbar />
			<form onSubmit={submitForm}>
				<main className="w-full bg-gradient-to-br from-blue-100/25 to-white p-10 md:pl-36 md:pr-5 md:pt-5 flex gap-20 min-h-[80vh] flex-col md:flex-row justify-center md:justify-normal">
					<div className="flex-[1] min-w-[33rem] bg-white shadow-xl shadow-slate-200 pt-16 flex flex-col p-6">
						<p className="mb-8 text-xl">Payment Method</p>
						<div className="flex justify-evenly h-20 w-full gap-8 mb-8 pr-8">
							<label className="relative flex-[1] bg-white shadow-sm">
								<input
									type="radio"
									name="paymethod"
									value="mastercard"
									className="peer opacity-0"
								></input>
								<div className="absolute -top-3 -right-3 h-8 w-8 rounded-full hidden peer-checked:block bg-blue-500"></div>
								<div className="absolute inset-0 peer-checked:bg-blue-600/30"></div>
							</label>
							<label className="relative flex-[1] bg-white shadow-sm">
								<input
									type="radio"
									name="paymethod"
									value="visa"
									className="peer opacity-0"
								></input>
								<div className="absolute -top-3 -right-3 h-8 w-8 rounded-full hidden peer-checked:block bg-blue-500"></div>
								<div className="absolute inset-0 peer-checked:bg-blue-600/30"></div>
							</label>
							<label className="relative flex-[1] bg-white shadow-sm">
								<input
									type="radio"
									name="paymethod"
									value="mtn"
									className="peer opacity-0"
								></input>
								<div className="absolute -top-3 -right-3 h-8 w-8 rounded-full hidden peer-checked:block bg-blue-500"></div>
								<div className="absolute inset-0 peer-checked:bg-blue-600/30"></div>
							</label>
							<label className="relative flex-[1] bg-white shadow-sm">
								<input
									type="radio"
									name="paymethod"
									value="vodafone"
									className="peer opacity-0"
								></input>
								<div className="absolute -top-3 -right-3 h-8 w-8 rounded-full hidden peer-checked:block bg-blue-500"></div>
								<div className="absolute inset-0 peer-checked:bg-blue-600/30"></div>
							</label>
						</div>
						<p className="mb-1">Cardholder name</p>
						<input
							type="text"
							name="cardholder"
							className="w-[95%] h-20 mb-8 focus:outline-none border border-slate-800/30 pl-3"
						></input>
						<div className="flex gap-3 mb-8">
							<div className="flex-[2]">
								<p>Card Number</p>
								<input
									type="text"
									name="card-number"
									className="w-full h-20 mt-1 focus:outline-none border border-slate-800/30 pl-3"
								/>
							</div>
							<div className="flex-[1]">
								<p>Date</p>
								<input
									type="text"
									name="date"
									className="w-full h-20 mt-1 focus:outline-none border border-slate-800/30 pl-3"
								/>
							</div>
							<div className="flex-[1]">
								<p>CCV</p>
								<input
									type="text"
									name="ccv"
									className="w-full h-20 mt-1 focus:outline-none border border-slate-800/30 pl-3"
								/>
							</div>
						</div>
						<div className="flex gap-3 mb-5 items-center">
							<FaDatabase className="inline text-md" />
							<p className="text-md text-slate-700/50">
								Credit card payments may take a little longer to process
							</p>
						</div>
						<div className="flex gap-3 items-center">
							<FaDatabase className="inline text-md" />
							<p className="text-md">
								Save my payment details for future purchase
							</p>
						</div>
					</div>
					<div className="flex-[1] min-w-[33rem] bg-white shadow-xl shadow-slate-200 pt-14 pl-10 pr-10 pb-8">
						<div className="flex flex-col mb-36">
							<p className="text-xl mb-6 font-bold">Order Summary</p>
							<input
								type="text"
								placeholder="Amount purcased (litres)"
								className="mb-4 text-md text-gray-400 focus:outline-none font-bold"
							/>
							<input
								type="text"
								name="amount"
								placeholder="Price per litres"
								className=" text-md text-gray-400 focus:outline-none font-bold"
							/>
						</div>
						<p className="text-lg font-bold">Total:</p>
						<div className="flex w-full justify-center pt-20">
							<button
								type="submit"
								className="bg-blue-600 text-white text-xl flex justify-center items-center w-full h-16 max-w-[35rem]"
							>
								{" "}
								Confirm your order
							</button>
						</div>
					</div>
				</main>
			</form>
		</div>
	);
}

export default Home;
