import React from "react";

function Navbar() {
	return (
		<div className="flex items-center pl-8 gap-10">
			<div className="w-20 h-16 bg-blue-400"></div>
			<ul className="flex w-full h-[6rem] bg-white items-center gap-3 text-slate-400">
				<li>
					<a>Add funds</a>
				</li>
				<li>
					<a>Checkout Details</a>
				</li>
				<li>
					<a>Confirm your Order</a>
				</li>
			</ul>
		</div>
	);
}

export default Navbar;
