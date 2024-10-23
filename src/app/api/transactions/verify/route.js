import { NextResponse } from "next/server";

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const DOMAIN = process.env.DOMAIN;

export async function GET(req) {
	try {
		const { searchParams } = new URL(req.url);
		const reference = searchParams.get("trxref");
		const url = `https://api.paystack.co/transaction/verify/${reference}`;
		console.log(url);
		const pay_res = await fetch(url, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${SECRET_KEY}`,
				"Content-Type": "application/json",
			},
		});

		if (!pay_res.ok) {
			throw new Error("Could not reach Paystack's server");
		}
		const data = await pay_res.json();

		if (data.data.status != "success") {
			return NextResponse.redirect(
				`${DOMAIN}/transaction-result?status=failure`
				// "localhost:3000/transaction-result?status=failure"
			);
		}

		const response = NextResponse.redirect(
			`${DOMAIN}/transaction-result?status=success`
		);

		return response;
	} catch (error) {
		return NextResponse.json(
			{ error: error.message || "An error occured" },
			{ status: 500 }
		);
	}
}
