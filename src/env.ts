const env = {
	paystack: {
		api_secret: String(process.env.PAYSTACK_SECRET_KEY),
		api_public: String(process.env.NEXT_PUBLIC_PAYSTACK_KEY),
	},
};

export default env;
