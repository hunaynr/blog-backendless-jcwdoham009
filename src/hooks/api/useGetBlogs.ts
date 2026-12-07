import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../../lib/axios";
import type { Blog } from "../../types/blog";

function useGetBlogs() {
    return useQuery({
        queryKey: ["blogs"],
        queryFn: async () => {
            const response = await axiosInstance.get<Blog[]>("data/Blogs");
            return response.data;
        },
    });
}

export default useGetBlogs;
