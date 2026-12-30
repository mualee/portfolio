"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

const STORAGE_KEY = "vite-ui-theme"; // kept so returning visitors keep their choice

const ThemeContext = createContext<{ setTheme: (theme: Theme) => void } | null>(null);

function applyTheme(theme: Theme) {
	const dark =
		theme === "dark" ||
		(theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
	document.documentElement.classList.toggle("dark", dark);
	document.documentElement.classList.toggle("light", !dark);
}

const savedTheme = (): Theme => {
	const saved = localStorage.getItem(STORAGE_KEY);
	return saved === "dark" || saved === "light" ? saved : "system";
};

/** The first paint is themed by the inline script in the root layout. */
export function ThemeProvider({ children }: { children: ReactNode }) {
	const [value] = useState(() => ({
		setTheme: (theme: Theme) => {
			localStorage.setItem(STORAGE_KEY, theme);
			applyTheme(theme);
		},
	}));

	// Changing language re-renders <html>, which drops the class set by that script.
	useEffect(() => {
		applyTheme(savedTheme());
		const mq = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => applyTheme(savedTheme());
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => {
	const context = useContext(ThemeContext);
	if (!context) throw new Error("useTheme must be used within a ThemeProvider");
	return context;
};
