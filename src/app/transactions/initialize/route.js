import { NextResponse } from "next/server";
import { nanoid } from "nanoid";

const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;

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

async function InitializePayment(data) {
	const { email, amount } = data;
	const payload = {
		email: email,
		amount: amount * 100,
		currency: "GHS",
		reference: nanoid(15),
		// callback_url: "localhost:3000/transactions/verify",
		callback_url: "www.coolors.co",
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

	if (!res.ok) {
		throw new Error("Failed to send data to paystack api");
	}
	const pay_res = await res.json();
	const redirect = pay_res.data.authorization_url;
	if (!URL.canParse(redirect)) {
		throw new Error("Cannot parse url");
	}
	const url = new URL(redirect);

	// const response = NextResponse.redirect(url);

	// response.headers.set("Access-Control-Allow-Origin", "*");
	// response.headers.set(
	// 	"Access-Control-Allow-Methods",
	// 	"GET, POST, PUT, DELETE, OPTIONS"
	// );
	// response.headers.set(
	// 	"Access-Control-Allow-Headers",
	// 	"Content-Type, Authorization"
	// );

	const response = NextResponse.json({
		message: "Payment Initialized",
		redirectUrl: url,
	});

	return response;
}
