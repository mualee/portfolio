import { type LocaleParams, resolveLocale } from "@/i18n/params";
import { privateMetadata } from "@/seo/metadata";
import { PostList } from "./PostList";

export async function generateMetadata({ params }: LocaleParams) {
	return privateMetadata(await resolveLocale(params), "posts");
}

export default async function PostsPage({ params }: LocaleParams) {
	await resolveLocale(params);
	return <PostList />;
}
