"use client";

import React, { useEffect, useState } from "react";

import { FaCheck, FaTimes } from "react-icons/fa";

function Navbar() {
	//to prevent window undefined on the server
	const [page, setPage] = useState("");
	const [pathname, setPathname] = useState("");
	useEffect(() => {
		const urlobj = new URL(window.location.href);
		setPathname(urlobj.pathname);
		setPage(urlobj.searchParams.get("status"));
	}, []);

	function Paymentinactive() {
		return (
			<li className="h-3 w-3 rounded-full bg-blue-400 flex items-center justify-center">
				<FaCheck className="inline text-[7px] text-blue-100" />
			</li>
		);
	}

	function VerificationInactive() {
		return (
			<li className="h-7 w-7 rounded-full bg-blue-100 flex items-center justify-center"></li>
		);
	}

	function Success() {
		return (
			<li className="h-7 w-7 rounded-full bg-blue-400 flex items-center justify-center">
				<FaCheck className="inline text-sm text-blue-50" />
			</li>
		);
	}

	function Failure() {
		return (
			<li className="h-7 w-7 rounded-full bg-red-100 flex items-center justify-center">
				<FaTimes className="inline text-sm text-gray-700" />
			</li>
		);
	}

	return (
		<div className="flex items-center justify-center w-full">
			{}
			<ul className="relative flex w-64 h-[7rem] items-center justify-between">
				<hr className="absolute w-full border-blue-500 -z-10" />
				<li className="h-3 w-3 rounded-full bg-blue-400 flex items-center justify-center">
					<FaCheck className="inline text-[7px] text-blue-100" />
				</li>
				{pathname === "/" ? (
					<li className="h-7 w-7 rounded-full bg-blue-400 flex items-center justify-center">
						<FaCheck className="inline text-xs text-blue-100" />
					</li>
				) : (
					<Paymentinactive />
				)}

				{pathname === "/transaction-result" ? (
					page === "success" ? (
						<Success />
					) : (
						<Failure />
					)
				) : (
					<VerificationInactive />
				)}
			</ul>
		</div>
	);
}

export default Navbar;
