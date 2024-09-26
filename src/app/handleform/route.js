import { NextResponse } from "next/server";

// const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const SECRET_KEY = "sk_test_6a2cb43cd72c0e4f6cbc59158333b1a785780219";

export async function POST(req) {
	try {
		const body = await req.json();
		const { email, amount } = body;
		const payload = {
			email: email,
			amount: amount * 100,
			currency: "GHS",
			reference: "6576788990",
			// callback_url: "",
			channels: ["card", "ussd", "bank"],
		};

		const response = await fetch(
			"https://api.paystack.co/transaction/initialize",
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${SECRET_KEY}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify(payload),
			}
		);

		if (!response.ok) {
			throw new Error("Failed to send data to paystack api");
		}

		const pay_res = await response.json();
		const redirect = pay_res.data.authorization_url;
		console.log(redirect);

		return NextResponse.json({
			message: "Payment successfully Initiated",
			data: pay_res,
		});
	} catch (error) {
		return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
	}
}

// +2348086526567;
