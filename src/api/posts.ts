import axiosInstance from "@/config/axios";

export interface Post {
	id: number;
	title: string;
}

export const getPosts = async () => {
	const { data } = await axiosInstance.get<Post[]>("/posts");
	return data;
};
