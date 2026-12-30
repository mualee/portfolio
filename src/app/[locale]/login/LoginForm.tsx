"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRouter } from "@/i18n/navigation";

// UI
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "@/components/ui/card";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Icons
import { Lightbulb } from "lucide-react";

// Constants
import { AUTH_KEY } from "@/constants";

export function LoginForm() {
	const t = useTranslations("login");
	const router = useRouter();
	const { toast } = useToast();

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Demo login: remember who signed in, never the password.
		localStorage.setItem(AUTH_KEY, JSON.stringify({ email: formData.email }));

		toast({
			description: t("success"),
		});

		router.push("/dashboard");
	};

	return (
		<div className="flex items-center justify-center w-full h-screen">
			<section className="flex items-center justify-center flex-1 w-full h-full md:w-1/2">
				<Card>
					<CardHeader>
						<CardTitle>{t("title")}</CardTitle>
						<CardDescription>
							{t("description")}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div>
								<Label htmlFor="email">{t("email")}</Label>
								<Input
									id="email"
									autoComplete="email"
									type="email"
									value={formData.email}
									onChange={(e) =>
										setFormData({ ...formData, email: e.target.value })
									}
									required
									placeholder="yourmail@mail.com"
								/>
							</div>
							<div>
								<Label htmlFor="password">{t("password")}</Label>
								<Input
									id="password"
									autoComplete="current-password"
									type="password"
									value={formData.password}
									onChange={(e) =>
										setFormData({ ...formData, password: e.target.value })
									}
									required
									placeholder="************"
								/>
							</div>
							<div className="flex items-center justify-center gap-4">
								<Button
									type="button"
									onClick={() => router.replace("/")}
									variant={"outline"}
								>
									{t("back")}
								</Button>
								<Button type="submit">{t("submit")}</Button>
							</div>
						</form>
					</CardContent>
					<CardFooter>
						<Lightbulb className="mr-2 text-yellow-500" />
						<small>{t("hint")}</small>
					</CardFooter>
				</Card>
			</section>
			<section className="flex-col items-center justify-center flex-1 hidden h-full md:flex md:w-1/2 bg-primary">
				<Image
					width={96}
					height={96}
					src="/logo.png"
					className="invert dark:invert-0"
					alt=""
				/>
				<h2 className="text-4xl font-bold text-primary-foreground">
					{t("welcome")}
				</h2>
			</section>
		</div>
	);
}
