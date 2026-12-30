import { Glasses } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStereo } from "@/store/stereo";

export function StereoToggle() {
	const { on, toggle } = useStereo();
	return (
		<Button
			variant="outline"
			onClick={toggle}
			aria-pressed={on}
			aria-label="3D glasses mode"
			title="Red/cyan 3D glasses mode"
			className="gap-2 px-3"
		>
			<Glasses className="size-5" aria-hidden />
			<span className="tabular-nums">{on ? "3D on" : "3D off"}</span>
		</Button>
	);
}
