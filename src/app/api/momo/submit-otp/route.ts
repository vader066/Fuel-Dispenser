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

		const pay_res: SubmitOTPResponse = await res.json();
		let myapiresponse = "";

		if (!pay_res.status) {
			throw new Error(pay_res.message);
		}

		// if(pay_res.data.status === "failed"){
		//   myapiresponse = pay_res.data.message as string
		// } else if (pay_res.data.status === "success"){
		//   myapiresponse = pay_res.data.message as string
		// }
		myapiresponse = pay_res.data.message as string;

		const response: NextResponse<SOAPIResponse> = NextResponse.json({
			message: myapiresponse,
		});
	} catch (error) {
		console.log(error);
	}
}

export type SOAPIResponse = {
	message: string;
};
