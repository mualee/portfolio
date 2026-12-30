"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getPosts } from "@/api/posts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export function PostList() {
	const t = useTranslations("admin");
	const { data, isError } = useQuery({ queryKey: ["posts"], queryFn: getPosts });

	return (
		<Card>
			<CardHeader>
				<CardTitle>{t("postList")}</CardTitle>
			</CardHeader>
			<CardContent>
				{isError ? (
					<p role="alert">{t("error")}</p>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>{t("number")}</TableHead>
								<TableHead>{t("postTitle")}</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{data
								? data.map((post, index) => (
										<TableRow key={post.id}>
											<TableCell>{index + 1}</TableCell>
											<TableCell>{post.title}</TableCell>
										</TableRow>
									))
								: Array.from({ length: 10 }, (_, index) => (
										<TableRow key={index}>
											<TableCell>
												<Skeleton className="h-4 w-full" />
											</TableCell>
											<TableCell>
												<Skeleton className="h-4 w-full" />
											</TableCell>
										</TableRow>
									))}
						</TableBody>
					</Table>
				)}
			</CardContent>
		</Card>
	);
}
