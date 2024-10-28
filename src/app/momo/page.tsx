"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { MOMOAPIRESPONSE, MomoData, Provider} from "@/Types";
import { RadioButton } from "@/components/ui/RadioButton";
import { Input } from "@/components/ui/Input";

function Page() {
	const [formData, setFormData] = useState<MomoData>({
		amount: 0,
		email: "humphreydonkor066@gmail.com",
		phonenumber: "",
		provider: Provider.mtn,
	});

  const [responsedata, setResponseData] = useState<MOMOAPIRESPONSE | undefined>(undefined)

	function handleChange(e: ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value }); //why is square brackets around name?
	}

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		try {
			console.log(formData);
			e.preventDefault();
			const response = await fetch("/api/momo/create-charge", {
				method: "POST",
				mode: "no-cors",
				headers: {
					"content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			if (!response.ok) {
				throw new Error("Failed to submit form");
			}

			const data: MOMOAPIRESPONSE = await response.json();
      setResponseData(data)
			console.log(data);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="flex justify-center items-center w-full h-[100vh] font-serif">
      {responsedata && 
      (<div className="text-lg text-amber-950"> {responsedata.prompt} </div>)
      }
			<form
				onSubmit={handleSubmit}
				className="flex flex-col justify-center w-full p-16"
			>
				<div className="flex gap-6 mb-8">
					<RadioButton
						name="provider"
						value={Provider.vod}
						onChange={handleChange}
						className="relative w-20 h-10 shadow-sm rounded-sm border bg-slate-50"
					>
						<div className="absolute inset-0 peer-checked:bg-blue-400 text-center content-center">
							Vodafone
						</div>
					</RadioButton>
					<RadioButton
						name="provider"
						value = {Provider.mtn}
						onChange={handleChange}
						className="relative w-20 h-10 shadow-sm rounded-sm border bg-slate-50"
					>
						<div className="absolute inset-0 peer-checked:bg-blue-400 text-center content-center">
							MTN
						</div>
					</RadioButton>
					<RadioButton
						name="provider"
						value={Provider.atl}
						onChange={handleChange}
						className="relative w-20 h-10 shadow-sm rounded-sm border bg-slate-50"
					>
						<div className="absolute inset-0 peer-checked:bg-blue-400 text-center content-center">
							Tigo
						</div>
					</RadioButton>
				</div>
				<div className="flex flex-col gap-3 w-[90%] max-w-[50rem] h-full">
					<p className="text-md ">Phone Number</p>
					<Input
						type="text"
						name="phonenumber"
						value={formData.phonenumber}
						onChange={handleChange}
						className="border w-[30rem] border-gray-200 bg-blue-200/10 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					/>
					<p className="text-md ">Amount</p>
					<Input
						type="number"
						name="amount"
						value={formData.amount}
						onChange={handleChange}
						className="border w-[30rem] border-gray-200 bg-blue-200/10 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					/>

					<button
						type="submit"
						className="p-5 w-[20rem] bg-blue-700 rounded-2xl"
					>
						{" "}
						Submit{" "}
					</button>
				</div>
			</form>
		</div>
	);
}

export default Page;
