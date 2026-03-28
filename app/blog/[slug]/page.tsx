import { marked } from "marked";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    const html = await marked(post.content);

    return (
        <main className="mx-auto max-w-3xl px-6 py-12">
            <article>
                <h1 className="mb-4 text-4xl font-bold">{post.meta.title}</h1>
                <p className="mb-8 text-gray-500">{post.meta.date}</p>

                <div
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: html }}
                />
            </article>
        </main>
    );
}