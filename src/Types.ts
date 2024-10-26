import { ChangeEventHandler } from "react";

export type InputProps = {
	type?: string;
	className?: string;
	name?: string;
	value?: string | number;
	onChange?: ChangeEventHandler<HTMLInputElement>;
};

export type MomoData = {
	amount: number;
	email: string;
	phonenumber: string;
	provider: "mtn" | "tgo" | "vod";
};

export type CHARGERESPONSE = {
	status: boolean;
	message: string;
	data: {
		reference: string;
		status: "pay_offline" | "send_otp";
		display_text: string;
	};
};
