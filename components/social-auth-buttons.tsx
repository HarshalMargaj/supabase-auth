import { createClient } from "@/lib/supabase/client";
import Image from "next/image";
import SocialButton from "./SocialButton";

type providers = "google" | "facebook" | "github";

type providersType = {
	name: providers;
	label: string;
	icon: string;
	size: number;
};

const providers: providersType[] = [
	{
		name: "google",
		label: "Continue with Google",
		icon: "/google.svg",
		size: 30,
	},
	{
		name: "facebook",
		label: "Continue with Facebook",
		icon: "/facebook.svg",
		size: 32,
	},
	{
		name: "github",
		label: "Continue with GitHub",
		icon: "/icons8-github.svg",
		size: 32,
	},
];

const SocialAuthButtons = () => {
	const handleOAuthLogin = async (provider: providers) => {
		const supabase = createClient();
		await supabase.auth.signInWithOAuth({
			provider,
			options: {
				redirectTo: `${location.origin}/auth/callback`,
			},
		});
	};

	return (
		<div className="space-y-2">
			{providers.map((provider: providersType) => (
				<SocialButton
					key={provider.name}
					action={() => handleOAuthLogin(provider.name)}
				>
					<Image
						src={provider.icon}
						width={provider.size}
						height={provider.size}
						alt={provider.name}
					/>
					{provider.label}
				</SocialButton>
			))}
		</div>
	);
};

export default SocialAuthButtons;
