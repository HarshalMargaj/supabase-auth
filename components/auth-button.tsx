import { createClient } from "@/lib/supabase/server";
import Image from "next/image";
import Link from "next/link";

import { LogoutButton } from "./logout-button";
import { Button } from "./ui/button";

export async function AuthButton() {
	const supabase = await createClient();

	// You can also use getUser() which will be slower.
	const { data } = await supabase.auth.getClaims();

	const user = data?.claims;

	return user ? (
		<div className="flex items-center gap-4">
			Hey, {user?.user_metadata?.full_name || user?.email}!
			<Image
				src={user?.user_metadata?.avatar_url || "/profile.jpg"}
				width={36}
				height={36}
				alt="avatar"
				className="rounded-full"
			/>
			<LogoutButton />
		</div>
	) : (
		<div className="flex gap-2">
			<Button asChild size="sm" variant={"outline"}>
				<Link href="/auth/login">Sign in</Link>
			</Button>
			<Button asChild size="sm" variant={"default"}>
				<Link href="/auth/sign-up">Sign up</Link>
			</Button>
		</div>
	);
}
