import type { Blog } from "@/types/blog";
import { Link } from "react-router";

interface BlogCardProps {
    blog: Blog;
}

function BlogCard({ blog }: BlogCardProps) {
    return (
        <Link to={`/blogs/${blog.objectId}`} key={blog.objectId}>
            <div className="rounded-lg border border-black p-8">
                <img src={blog.thumbnail} alt="Gambar Thumbnail" />
                <p className="mt-4 font-mono text-sm">
                    {blog.category} - {blog.author}
                </p>
                <p className="text-xl font-bold">{blog.title}</p>
                <p>{blog.description}</p>
            </div>
        </Link>
    );
}

export default BlogCard;
