import React, { Suspense } from "react";

import { AuthButton } from "./auth-button";
import { ThemeSwitcher } from "./theme-switcher";

const Navbar = () => {
	return (
		<nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
			<div className="w-full flex justify-between items-center p-3 px-5 text-sm">
				<div className="font-bold text-2xl">Supabase Auth - NextJS</div>
				<div className="flex items-center gap-2">
					<Suspense>
						<AuthButton />
					</Suspense>
					<ThemeSwitcher />
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
