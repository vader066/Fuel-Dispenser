"use client";

import { ChangeEvent, FormEvent, useState, Suspense } from "react";
import { SOAPIResponse } from "@/app/api/momo/submit-otp/route";
import { Input } from "@/components/ui/Input";
import * as Toast from "@radix-ui/react-toast";
import { useSearchParams } from "next/navigation";

export type OTPPayload = {
	otp: string;
	reference: string;
};

function SubmitOTPContent() {
	const [open, setOpen] = useState<boolean>(false);
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [otp, setotp] = useState<string>("");
	const [apires, setApires] = useState<SOAPIResponse>({ message: "" });
	const searchParams = useSearchParams();
	const ref = searchParams.get("reference");
	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setotp(e.target.value);
	};
	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const payload: OTPPayload = {
			otp: otp,
			reference: ref ? ref : "",
		};
		console.log("submitting...");
		setIsSubmitting(true); //disable button
		try {
			const response = await fetch("/api/momo/submit-otp", {
				method: "POST",
				headers: {
					mode: "no-cors",
					"content-Type": "application/json",
				},
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				throw new Error("Failed to submit form");
			}

			const res: SOAPIResponse = await response.json();
			console.log(res);
			setApires(res);
			setOpen(true);
		} catch (error) {
			console.log(error);
		} finally {
			setIsSubmitting(false);
		}
	};
	return (
		<Toast.Provider duration={3000} swipeDirection="right">
			<div className="h-dvh w-full flex flex-col gap-16 items-center justify-center">
				<div className="text-2xl text-amber-900 font-bold">Enter OTP</div>
				<form onSubmit={handleSubmit} className="flex flex-col gap-8">
					<Input
						type="text"
						name="amount"
						value={otp}
						onChange={handleChange}
						className="border w-[30rem] border-gray-200 bg-blue-200/10 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					/>
					<button
						type="submit"
						className={`px-7 py-3 rounded-lg bg-black text-white ${
							isSubmitting ? "opacity-70" : ""
						}`}
						disabled={isSubmitting}
					>
						{isSubmitting ? "Submitting..." : "Submit"}
					</button>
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
					{apires.message}
				</Toast.Description>
			</Toast.Root>
			<Toast.ToastViewport className="fixed top-10 right-5 w-[30%] h-[150px] flex justify-end" />
		</Toast.Provider>
	);
}

export default function SubmitOTP() {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<SubmitOTPContent />
		</Suspense>
	);
}

// "use client";

// import { ChangeEvent, FormEvent, useState } from "react";
// import { SOAPIResponse } from "@/app/api/momo/submit-otp/route";
// import { Input } from "@/components/ui/Input";
// import * as Toast from "@radix-ui/react-toast";
// import { useSearchParams } from "next/navigation";

// export type OTPPayload = {
// 	otp: string;
// 	reference: string;
// };

// export default function SubmitOTP() {
// 	const [open, setOpen] = useState<boolean>(false);
// 	const [otp, setotp] = useState<string>("");
// 	const [apires, setApires] = useState<SOAPIResponse>({ message: "" });
// 	const searchParams = useSearchParams();
// 	const ref = searchParams.get("reference");
// 	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
// 		setotp(e.target.value);
// 	};
// 	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
// 		e.preventDefault();
// 		const payload: OTPPayload = {
// 			otp: otp,
// 			reference: ref ? ref : "",
// 		};
// 		console.log(payload);
// 		try {
// 			const response = await fetch("/api/momo/submit-otp", {
// 				method: "POST",
// 				headers: {
// 					mode: "no-cors",
// 					"content-Type": "application/json",
// 				},
// 				body: JSON.stringify(payload),
// 			});

// 			if (!response.ok) {
// 				throw new Error("Failed to submit form");
// 			}

// 			const res: SOAPIResponse = await response.json();
// 			console.log(res);
// 			setApires(res);
// 			setOpen(true);
// 		} catch (error) {
// 			console.log(error);
// 		}
// 	};
// 	return (
// 		<Toast.Provider duration={3000} swipeDirection="right">
// 			<div className="h-dvh w-full flex flex-col gap-16 items-center justify-center">
// 				<div className="text-2xl text-amber-900 font-bold">Enter OTP</div>
// 				<form onSubmit={handleSubmit} className="flex flex-col gap-8">
// 					<Input
// 						type="number"
// 						name="amount"
// 						value={otp}
// 						onChange={handleChange}
// 						className="border w-[30rem] border-gray-200 bg-blue-200/10 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
// 					/>
// 					<button
// 						type="submit"
// 						className="px-7 py-3 rounded-lg bg-black text-white"
// 					>
// 						Submit
// 					</button>
// 				</form>
// 			</div>
// 			<Toast.Root
// 				open={open}
// 				onOpenChange={setOpen}
// 				className=" bg-red-300 max-w-fit max-h-fit p-2 shadow-lg rounded-sm shadow-gray-200 data-[swipe=cancel]:translate-x-0 data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[state=closed]:animate-hide data-[state=open]:animate-slideIn data-[swipe=end]:animate-swipeOut data-[swipe=cancel]:transition-[transform_200ms_ease-out]"
// 			>
// 				<Toast.Title className="font-bold text-lg font-serif">
// 					Payment status:
// 				</Toast.Title>
// 				<Toast.Description className="font-sans text-amber-950">
// 					{apires.message}
// 				</Toast.Description>
// 			</Toast.Root>
// 			<Toast.ToastViewport className="fixed top-10 right-5 w-[30%] h-[150px] flex justify-end" />
// 		</Toast.Provider>
// 	);
// }
