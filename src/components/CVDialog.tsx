"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";

interface CVDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export default function CVDialog({ open, onOpenChange }: CVDialogProps) {
	const t = useTranslations("cv");
	const handleDownloadPNG = () => {
		const link = document.createElement('a');
		link.href = '/cv/CV.png';
		link.download = 'CV-MuaLee.png';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	const handleDownloadPDF = () => {
		const link = document.createElement('a');
		link.href = '/cv/CV.pdf';
		link.download = 'CV-MuaLee.pdf';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-xl max-h-[90vh] overflow-auto" aria-describedby={undefined}>
				<DialogHeader>
					<DialogTitle>{t("title")}</DialogTitle>
				</DialogHeader>
				<div className="flex items-center justify-center p-4">
					<Image
						src="/cv/CV.png"
						alt={t("alt")}
						width={1190}
						height={1684}
						sizes="(min-width: 640px) 576px, 100vw"
						className="w-full h-auto rounded-lg shadow-lg"
					/>
				</div>
				<DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-between">
					<Button
						variant="outline"
						onClick={() => onOpenChange(false)}
					>
						{t("cancel")}
					</Button>
					<div className="flex gap-2">
						<Button
							variant="default"
							onClick={handleDownloadPNG}
							className="gap-2"
						>
							<Download className="w-4 h-4" />
							{t("png")}
						</Button>
						<Button
							variant="default"
							onClick={handleDownloadPDF}
							className="gap-2"
						>
							<Download className="w-4 h-4" />
							{t("pdf")}
						</Button>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
