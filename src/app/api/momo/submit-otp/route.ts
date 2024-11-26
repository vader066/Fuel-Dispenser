import { SubmitOTPResponse } from "@/API-Response-Types";
import { OTPPayload } from "@/app/momo/submit-otp/page";
import { NextRequest, NextResponse } from "next/server";

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

export async function POST(req: NextRequest) {
	try {
		const body: OTPPayload = await req.json();
		const payload = {
			otp: body.otp,
			reference: body.reference,
		};

		const res = await fetch("https://api.paystack.co/charge/submit_otp", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${SECRET_KEY}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		// Error when request cannot be sent
		if (!res.status) {
			throw new Error("Error submitting OTP");
		}

		const pay_res: SubmitOTPResponse = await res.json();
		let myapiresponse = "";

		// Error Response when paystack rejects the request
		if (!pay_res.status) {
			const response: NextResponse<SOAPIResponse> = NextResponse.json({
				message: `${pay_res.message}`,
			});
			return response;
		}

		// If Paystack accepts the request
		myapiresponse = pay_res.data.message as string;

		const response: NextResponse<SOAPIResponse> = NextResponse.json({
			message: myapiresponse,
			res: "OTP successfully submitted",
			fullres: pay_res,
		});

		return response;
	} catch (error) {
		console.log(error);
	}
}

export type SOAPIResponse = {
	message: string;
	res?: string;
	fullres?: any;
};
