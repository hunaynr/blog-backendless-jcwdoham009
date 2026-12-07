import { axiosInstance } from "@/lib/axios";
import type { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";

function useGetBlog(objectId?: string) {
    return useQuery({
        queryKey: ["blog", objectId],
        queryFn: async () => {
            const response = await axiosInstance.get<Blog>(
                `data/Blogs/${objectId}`,
            );
            return response.data;
        },
    });
}

export default useGetBlog;
