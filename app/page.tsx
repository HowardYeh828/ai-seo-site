import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <section className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">AI SEO 內容站</h1>
        <p className="text-lg text-gray-600">
          用 AI 做 SEO 內容、工具頁、聯盟行銷變現。
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">最新文章</h2>
        <div className="space-y-6">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-xl border p-4">
              <h3 className="mb-2 text-xl font-semibold">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mb-2 text-gray-600">{post.description}</p>
              <p className="text-sm text-gray-500">{post.date}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}