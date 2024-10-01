import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const raleway = Raleway({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "fuel-dispenser",
	description: "Payment system for fuel dispenser system",
};

export default function Layout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {

	return (
		<html lang="en">
			<body className={raleway.className}>
				<Navbar/>
				{children}
			</body>
		</html>
	);
}
