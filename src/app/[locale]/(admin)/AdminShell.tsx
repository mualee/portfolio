"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import AppSidebar from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AUTH_KEY } from "@/constants";
import { useRouter } from "@/i18n/navigation";

const subscribe = (onChange: () => void) => {
	window.addEventListener("storage", onChange);
	return () => window.removeEventListener("storage", onChange);
};

/**
 * Demo gate only: it checks a localStorage flag in the browser, so it hides
 * nothing from a determined visitor. Put real data behind server-side auth.
 */
export function AdminShell({ children }: { children: ReactNode }) {
	const router = useRouter();
	const authed = useSyncExternalStore(
		subscribe,
		() => localStorage.getItem(AUTH_KEY) !== null,
		() => null,
	);
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: { queries: { staleTime: 1000 * 60 * 5, gcTime: 1000 * 60 * 10 } },
			}),
	);

	useEffect(() => {
		if (authed === false) router.replace("/login");
	}, [authed, router]);

	if (!authed) return null;
	return (
		<QueryClientProvider client={queryClient}>
			<SidebarProvider>
				<AppSidebar />
				<main className="h-screen w-full overflow-y-auto p-6">{children}</main>
			</SidebarProvider>
		</QueryClientProvider>
	);
}
