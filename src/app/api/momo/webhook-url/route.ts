import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import env from "@/env";

const secret = env.paystack.api_secret;

export async function POST(req: NextRequest) {
	const hash = createHmac("sha512", secret)
		.update(JSON.stringify(req.body))
		.digest("hex");

	if (hash == req.headers.get("x-paystack-signature")) {
		const event = await req.json();
		VerifyTransaction(event);
	}

	const response = NextResponse.json({ message: "success" }, { status: 200 });
	return response;
}

async function VerifyTransaction(event: object) {
	const payload = event;
	fetch("/api/momo/verify-charge", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	});
}
