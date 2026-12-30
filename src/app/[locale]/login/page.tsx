import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { privateMetadata } from "@/seo/metadata";
import { LoginForm } from "./LoginForm";

export async function generateMetadata({ params }: LocaleParams) {
	return privateMetadata(await resolveLocale(params), "login");
}

export default async function LoginPage({ params }: LocaleParams) {
	await resolveLocale(params);
	return <LoginForm />;
}
