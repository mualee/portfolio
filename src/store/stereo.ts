import { create } from "zustand";

const KEY = "stereo";

interface StereoState {
	on: boolean;
	toggle: () => void;
}

const apply = (on: boolean) => {
	document.documentElement.dataset.stereo = on ? "on" : "off";
};

const initial = localStorage.getItem(KEY) !== "off";
apply(initial);

/** Whether the red/cyan 3D effect is shown, for both the WebGL scene and the type. */
export const useStereo = create<StereoState>((set, get) => ({
	on: initial,
	toggle: () => {
		const on = !get().on;
		localStorage.setItem(KEY, on ? "on" : "off");
		apply(on);
		set({ on });
	},
}));
