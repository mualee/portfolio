"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type * as React from "react";
import {
	AudioWaveform,
	
	Command,
	Frame,
	GalleryVerticalEnd,
	Map as MapIcon,
	NotepadText,
	PieChart,

} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
// import { TeamSwitcher } from "@/components/team-switcher";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarRail,
	SidebarMenu,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	teams: [
		{
			name: "Acme Inc",
			logo: GalleryVerticalEnd,
			plan: "Enterprise",
		},
		{
			name: "Acme Corp.",
			logo: AudioWaveform,
			plan: "Startup",
		},
		{
			name: "Evil Corp.",
			logo: Command,
			plan: "Free",
		},
	],
	navMain: [
		{
			title: "Posts",
			url: "/posts",
			icon: NotepadText,
			items: [
				{
					title: "List",
					url: "/posts",
				},
			],
		},
	],
	projects: [
		{
			name: "Design Engineering",
			url: "/abc",
			icon: Frame,
		},
		{
			name: "Sales & Marketing",
			url: "#",
			icon: PieChart,
		},
		{
			name: "Travel",
			url: "#",
			icon: MapIcon,
		},
	],
};

export default function AppSidebar({
	...props
}: React.ComponentProps<typeof Sidebar>) {
	const t = useTranslations("admin");
	const navMain = data.navMain.map((item) => ({
		...item,
		title: t("posts"),
		items: item.items.map((sub) => ({ ...sub, title: t("list") })),
	}));
	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				{/* <TeamSwitcher teams={data.teams} /> */}
				<SidebarMenu>
					<SidebarMenuItem>
						<div className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground flex items-center ">
							<div>
								<Image src="/logo.JPG" width={48} height={48} alt="" />
							</div>
							<div className="grid flex-1 ml-2 text-sm leading-tight text-left">
								<span className="font-semibold truncate">
									Your Company Name
								</span>
								<span className="text-xs truncate">Your Company Detail</span>
							</div>
						</div>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={navMain} />
				<NavProjects projects={data.projects} />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={data.user} />
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
