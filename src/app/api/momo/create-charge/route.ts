import { CHARGERESPONSE, MomoData } from "@/Types";
import { NextRequest, NextResponse } from "next/server";

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const TEST = process.env.TEST;

let testmomo: string;

export async function POST(req: NextRequest) {
	try {
		const body: MomoData = await req.json();
		if (TEST === "true") {
			testmomo = "0551234987";
		} else if (TEST === "false") {
			testmomo = body.phonenumber;
		}
		const payload = {
			amount: body.amount * 100,
			email: body.email,
			currency: "GHS",
			mobile_money: {
				phone: testmomo,
				provider: body.provider,
			},
		};
		const res = await fetch("https://api.paystack.co/charge", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${SECRET_KEY}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		const pay_res: CHARGERESPONSE = await res.json();
		if (!pay_res.status) {
			throw new Error(`Paytack could not charge: ${pay_res.message}`);
		}

		const response = NextResponse.json({
			reference: pay_res.data.reference,
			provider: body.provider,
			message: pay_res.message, //Charge created
			amount: pay_res.data.amount,
			display_text: pay_res.data.display_text, //dial *110# for vodafone
      prompt: pay_res.data.status, 
		});

		return response;
	} catch (error) {
		if (error instanceof Error) {
			return NextResponse.json({
				message: error.message,
				envar: SECRET_KEY,
			});
		} else {
			return NextResponse.json("Paystack API call went wrong: Unknown cause");
		}
	}
}
