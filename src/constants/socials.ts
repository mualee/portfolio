import { Facebook, Github, MessageCircleMore } from "lucide-react";
import { site } from "@/seo/site";

export const socials = [
	{ label: "GitHub", href: site.social.github, Icon: Github },
	{ label: "Facebook", href: site.social.facebook, Icon: Facebook },
	{ label: "WhatsApp", href: site.social.whatsapp, Icon: MessageCircleMore },
];
