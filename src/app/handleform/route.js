import { NextResponse } from "next/server";

export async function GET({ request }) {
	const data = {
		name: "Humphrey Donkor",
		age: 24,
		school: "KNUST",
	};

	return NextResponse.json(data);
}

export async function POST(req) {
	try {
		const body = await req.json();
		const { name, age } = body;

		return NextResponse.json({
			message: "Data received successfully",
			data: {
				name,
				age,
			},
		});
	} catch (error) {}
}
+2348086526567;
