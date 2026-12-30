import type { ReactNode } from "react";
import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { AdminShell } from "./AdminShell";

export default async function AdminLayout({
	children,
	params,
}: LocaleParams & { children: ReactNode }) {
	await resolveLocale(params);
	return <AdminShell>{children}</AdminShell>;
}
