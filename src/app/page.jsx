"use client";

import React from "react";
import { motion } from "framer-motion";
import { useState } from "react";

function Home() {
	const rate = 15.39;
	const [isChecked, setIsChecked] = useState(false);
	const [email, setEmail] = useState("");
	const [amount, setAmount] = useState("0.00");
	const [amountInLitres, setAmountInLitres] = useState("");

	const handleAmount = (e) => {
		if (e.target.value < 0 || e.target.value > 500) {
			setAmountInLitres("");
		} else {
			setAmountInLitres(e.target.value);
			setAmount(e.target.value * rate);
		}
	};

	const handleEmail = (e) => {
		setEmail(e.target.value);
	};

	const handleCheck = (event) => {
		setIsChecked(event.target.checked);
	};

	const submitForm = async (e) => {
		e.preventDefault();
		const formData = {
			email: email,
			amount: amount,
			saveDetails: isChecked,
		};

		const response = await fetch("/transactions/initialize", {
			method: "POST",
			mode: "no-cors",
			headers: {
				"content-Type": "application/json",
			},
			body: JSON.stringify(formData),
		});

		if (response.ok) {
			const data = await response.json();
			if (data.redirectUrl) {
				window.location.href = data.redirectUrl;
			} else {
				console.error("No redirect URL found");
			}
		} else {
			console.error("Error submitting form");
		}
	};

	return (
		<div className="flex flex-col">
			<form onSubmit={submitForm}>
				<main className="w-full p-3">
					<div className="w-full flex flex-col gap-5 items-center justify-center h-auto mb-12">
						<p className="text-3xl text-blue-400 font-bold">Payment</p>
						<div className="h-14 w-14 rounded-full bg-blue-400"></div>
					</div>
					<div className="w-full mb-7">
						<p className="mb-1">Email</p>
						<input
							type="email"
							name="email"
							value={email}
							onChange={handleEmail}
							className="w-full h-14 focus:outline-none bg-blue-50 pl-3"
						></input>
					</div>
					<div className="w-full flex gap-3 mb-12">
						<div className="flex-[1]">
							<p>Amount in litres</p>
							<input
								type="number"
								name="amountInLitres"
								value={amountInLitres}
								onChange={handleAmount}
								className="w-full h-14 mt-1 focus:outline-none bg-blue-50 pl-3"
							/>
						</div>
						<div className="flex-[1] text-black font-bold">
							<p>Total Amount</p>
							<div className="w-full h-14 mt-1 focus:outline-none bg-blue-50 pl-3 flex items-center">
								<p className="text-xl">{amount}</p>
							</div>
						</div>
					</div>
					<div className="flex items-center justify-between mb-16">
						<p className="text-xs text-slate-600">
							Save my payment details for future purchase
						</p>
						<label className="cursor-pointer relative w-8 h-5 rounded-full overflow-hidden">
							<input
								type="checkbox"
								checked={isChecked}
								onChange={handleCheck}
								className="peer hidden"
							/>
							<div className="absolute inset-0 peer-checked:bg-blue-400 bg-gray-400"></div>
							<span className="w-[45%] h-4/5 bg-white absolute rounded-full top-[2px] left-[2px] peer-checked:left-[14px] transition-all duration-300"></span>
						</label>
					</div>
					<div className="text-slate-600">
						<p className="text-lg text-black font-bold mb-3">Summary</p>
						<div className="flex items-center justify-between mb-2">
							<p>Amount per litre</p>
							<p>Gh c {rate}</p>
						</div>
						<div className="flex items-center justify-between mb-2">
							<p>Amount bought (litres)</p>
							<p>{amountInLitres} (litres)</p>
						</div>
						<div className="flex items-center justify-between mb-2 text-black">
							<p className="font-bold">Total</p>
							<p>Gh c {amount}</p>
						</div>
						<div className="flex justify-between pl-10 items-center mt-10">
							<p className="text-3xl font-bold text-black">{amount}</p>
							<button
								type="submit"
								className="h-14 w-48 rounded-[2rem] bg-blue-400 text-white text-lg"
							>
								Checkout
							</button>
						</div>
					</div>
				</main>
			</form>
		</div>
	);
}

export default Home;
