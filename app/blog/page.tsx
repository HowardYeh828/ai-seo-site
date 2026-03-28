import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <main className="mx-auto max-w-4xl px-6 py-12">
            <h1 className="mb-8 text-3xl font-bold">文章列表</h1>

            <div className="space-y-6">
                {posts.map((post) => (
                    <article key={post.slug} className="rounded-xl border p-4">
                        <h2 className="mb-2 text-xl font-semibold">
                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        <p className="mb-2 text-gray-600">{post.description}</p>
                        <p className="text-sm text-gray-500">{post.date}</p>
                    </article>
                ))}
            </div>
        </main>
    );
}