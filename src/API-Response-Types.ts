export interface SubmitOTPResponse {
	status: boolean;
	message: string;
	data: {
		id: number;
		domain: string;
		status: string;
		reference: string;
		amount: number;
		message: string | null;
		gateway_response: string;
		paid_at: string;
		created_at: string;
		channel: string;
		currency: string;
		ip_address: string;
		metadata: string | null;
		log: any; // Replace with a specific type if you know the structure
		fees: number;
		fees_split: any; // Replace with a specific type if you know the structure
		authorization: {
			authorization_code: string;
			bin: string;
			last4: string;
			exp_month: string;
			exp_year: string;
			channel: string;
			card_type: string;
			bank: string;
			country_code: string;
			brand: string;
			reusable: boolean;
			signature: string | null;
			account_name: string | null;
		};
		customer: {
			id: number;
			first_name: string | null;
			last_name: string | null;
			email: string;
			customer_code: string;
			phone: string | null;
			metadata: string | null;
			risk_action: string;
			international_format_phone: string | null;
		};
		plan: any; // Replace with a specific type if you know the structure
		split: any; // Replace with a specific type if you know the structure
		order_id: string | null;
		paidAt: string;
		createdAt: string;
		requested_amount: number;
		pos_transaction_data: any; // Replace with a specific type if you know the structure
		source: any; // Replace with a specific type if you know the structure
		fees_breakdown: any; // Replace with a specific type if you know the structure
		transaction_date: string;
		plan_object: any; // Replace with a specific type if you know the structure
		subaccount: any; // Replace with a specific type if you know the structure
	};
}
