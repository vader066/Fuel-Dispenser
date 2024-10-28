import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import env from "../../../../env";


const SECRET_KEY = env.paystack.api_secret
const DOMAIN = process.env.DOMAIN;

export async function POST(req) {
	try {
		const body = await req.json();
		const response = InitializePayment(body);
		return response;
	} catch (error) {
		return NextResponse.json({ error: error.message }, { status: 400 });
	}
}

export async function OPTIONS() {
	const response = NextResponse.json(null, { status: 200 });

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
}

export async function InitializePayment(data) {
	const { email, amount } = data;
	const payload = {
		email: email,
		amount: amount * 100,
		currency: "GHS",
		reference: nanoid(15), //generates a random 15 character string
		callback_url: `${DOMAIN}/api/transactions/verify`,
		channels: ["card", "ussd", "bank", "mobile_money"],
	};

	const res = await fetch("https://api.paystack.co/transaction/initialize", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${SECRET_KEY}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	});

	const pay_res = await res.json();
	if (!pay_res.status) {
		throw new Error(`Paystack sent error: ${pay_res.message}`);
	}
	const redirectUrl = pay_res.data.authorization_url;
	if (!URL.canParse(redirectUrl)) {
		throw new Error("Cannot parse url");
	}

	const response = NextResponse.json({
		message: "Payment Initialized",
		redirectUrl: redirectUrl,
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
}
