import { create } from "zustand";

const KEY = "stereo";

interface StereoState {
	on: boolean;
	/** Reads the saved choice. Called after hydration, so server HTML always matches. */
	restore: () => void;
	toggle: () => void;
}

const apply = (on: boolean) => {
	document.documentElement.dataset.stereo = on ? "on" : "off";
};

/** Whether the red/cyan 3D effect is shown, for both the WebGL scene and the type. Off until chosen. */
export const useStereo = create<StereoState>((set, get) => ({
	on: false,
	restore: () => {
		const on = localStorage.getItem(KEY) === "on";
		apply(on);
		set({ on });
	},
	toggle: () => {
		const on = !get().on;
		localStorage.setItem(KEY, on ? "on" : "off");
		apply(on);
		set({ on });
	},
}));
