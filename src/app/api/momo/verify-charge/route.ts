import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import env from "@/env";

const secret = env.paystack.api_secret;

export async function POST(req: NextRequest) {
	const body = await req.json();
  if (body.event === "charge.success"){

  }

	const response = NextResponse.json({ message: "success" }, { status: 200 });
	return response;
}


