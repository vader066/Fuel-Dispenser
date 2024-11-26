"use client";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, FormEvent, useState } from "react";
import { MOMOAPIRESPONSE, MomoData, Provider } from "@/Types";
import * as Toast from "@radix-ui/react-toast";
import { RadioButton } from "@/components/ui/RadioButton";
import { Input } from "@/components/ui/Input";

function Page() {
	const router = useRouter();
	const [formData, setFormData] = useState<MomoData>({
		amount: 0,
		email: "humphreydonkor066@gmail.com",
		phonenumber: "",
		provider: Provider.mtn,
	});

	const [responsedata, setResponseData] = useState<MOMOAPIRESPONSE | undefined>(
		undefined
	);
	const [open, setOpen] = useState<boolean | undefined>(false);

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

			// Error if failed to submit form
			if (!response.ok) {
				throw new Error(
					"Failed to submit form Or server did not provide response"
				);
			}

			const data: MOMOAPIRESPONSE = await response.json();
			setResponseData(data);

			//redirect to otp page
			if (data.prompt === "send_otp") {
				router.push(
					`/momo/submit-otp?reference=${encodeURIComponent(data.reference)}`
				);
			}

			if (data.prompt === "pay_offline") {
				setOpen(true); //Show toaster
			}
			console.log(data);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<Toast.Provider duration={3000} swipeDirection="right">
			<div className="flex justify-center items-center w-full h-[100vh] font-serif">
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
							value={Provider.mtn}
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
			<Toast.Root
				open={open}
				onOpenChange={setOpen}
				className=" bg-red-300 max-w-fit max-h-fit p-2 shadow-lg rounded-sm shadow-gray-200 data-[swipe=cancel]:translate-x-0 data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[state=closed]:animate-hide data-[state=open]:animate-slideIn data-[swipe=end]:animate-swipeOut data-[swipe=cancel]:transition-[transform_200ms_ease-out]"
			>
				<Toast.Title className="font-bold text-lg font-serif">
					Payment status:
				</Toast.Title>
				<Toast.Description className="font-sans text-amber-950">
					{responsedata?.prompt}
				</Toast.Description>
			</Toast.Root>
			<Toast.ToastViewport className="fixed top-10 right-5 w-[30%] h-[150px] flex justify-end" />
		</Toast.Provider>
	);
}

export default Page;
