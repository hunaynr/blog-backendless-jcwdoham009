import BlogCard from "@/components/BlogCard";
import Loading from "@/components/Loading";
import useGetBlogs from "../hooks/api/useGetBlogs";

function Home() {
    const { data: blogs, isLoading } = useGetBlogs();

    return (
        <div className="container mx-auto py-4">
            {isLoading ? (
                <Loading />
            ) : (
                <div className="grid grid-cols-3 gap-8">
                    {blogs?.map((blog) => {
                        return <BlogCard blog={blog} />;
                    })}
                </div>
            )}
        </div>
    );
}

export default Home;
