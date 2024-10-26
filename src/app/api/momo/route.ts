import { CHARGERESPONSE, MomoData } from "@/Types";
import { NextRequest, NextResponse } from "next/server";

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const testmomo = "0551234987";

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const payload = {
			amount: body.amount,
			email: body.email,
			currency: "GHS",
			mobile_money: {
				phone: testmomo,
				provider: body.provider,
			},
		};

		console.log(payload);

		const res = await fetch("https://api.paystack.co/charge", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${SECRET_KEY}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		if (!res.ok) {
			throw new Error("Failed to send charge request to paystack");
		}

		const pay_res: CHARGERESPONSE = await res.json();

		if (body.provider !== "vod") {
			if (pay_res.status) {
				console.log(pay_res.message);
				console.log(pay_res.data.display_text);
			} else {
				throw new Error("Paystack could not charge");
			}
		} else {
			console.log("Dial *110# to generate voucher");
		}
		const response = NextResponse.json({
			message: "Charge Created",
			email: payload,
		});

		response.headers.set("Access-Control-Allow-Origin", "*");
		response.headers.set(
			"Access-Control-Allow-Methods",
			"GET, POST, PUT, DELETE, OPTIONS"
		);
		response.headers.set(
			"Access-Control-Allow-Headers",
			"Content-Type, Authorization"
		);

		return response;
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: error });
	}
}
