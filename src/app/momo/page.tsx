"use client";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, FormEvent, useState } from "react";
import { MOMOAPIRESPONSE, MomoData, Provider } from "@/Types";
import * as Toast from "@radix-ui/react-toast";
import { Input } from "@/components/ui/Input";
import { FaArrowLeft } from "react-icons/fa";
import { Wallet } from "@/components/icons/wallet";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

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
	const [step, setStep] = useState(1);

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
			// notify user to enter Momo pin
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
			<div className="contents">
				<form
					onSubmit={handleSubmit}
					className="flex flex-col bg-primary w-full h-screen p-6 pt-10 text-white"
				>
					<div className="flex-none">
						<div className="relative flex justify-center items-center">
							<button
								disabled={step === 1}
								className="absolute left-0 text-white disabled:opacity-15 hover:bg-secondary p-3 rounded-xl"
								onClick={() => {
									setStep((prev) => prev - 1);
								}}
							>
								<FaArrowLeft />
							</button>
							<span>Make Payment</span>
						</div>
					</div>
					<div className="flex-1 pt-[40%] flex flex-col gap-7">
						{step == 1 && (
							<div className="contents">
								<div className="bg-secondary w-full flex flex-col gap-3 p-3 rounded-2xl pb-28">
									<div className="flex gap-3">
										<span>
											<Wallet />
										</span>
										<div className="flex flex-col">
											<span>Mobile Money</span>
											<span className="text-xs text-accent">
												MTN Mobile Money, Telecel Cash
											</span>
										</div>
									</div>
									<div className="w-full space-y-1">
										<label htmlFor="provider" className="text-sm">
											Provider
										</label>
										<Select>
											<SelectTrigger className="w-[180px]">
												<SelectValue
													placeholder="Select a Provider"
													className="placeholder:text-accent text-xs"
												/>
											</SelectTrigger>
											<SelectContent className="bg-white">
												<SelectItem value="mtn">MTN</SelectItem>
												<SelectItem value="voda">VODAFONE</SelectItem>
											</SelectContent>
										</Select>

										<label htmlFor="phonenumber" className="text-sm">
											Mobile Money Number
										</label>
										<Input
											id="phonenumber"
											type="text"
											name="phonenumber"
											value={formData.phonenumber}
											onChange={handleChange}
											placeholder="Enter your mobile money number"
											className="border w-full border-gray-200 bg-blue-200/10 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-xs placeholder:text-accent"
										/>
									</div>
								</div>
								<button
									className="bg-tertiary rounded-xl w-full p-3"
									onClick={() => setStep(2)}
								>
									Continue
								</button>
							</div>
						)}
						{step == 2 && (
							<div className="items-center justify-center">Step 2</div>
						)}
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
