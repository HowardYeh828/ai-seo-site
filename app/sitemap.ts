import { getAllPosts } from "@/lib/posts";

export default function sitemap() {
    const siteUrl = "https://yourdomain.com";
    const posts = getAllPosts();

    const postUrls = posts.map((post) => ({
        url: `${siteUrl}/blog/${post.slug}`,
        lastModified: post.date,
    }));

    return [
        { url: `${siteUrl}/`, lastModified: new Date() },
        { url: `${siteUrl}/blog`, lastModified: new Date() },
        { url: `${siteUrl}/tools`, lastModified: new Date() },
        { url: `${siteUrl}/about`, lastModified: new Date() },
        { url: `${siteUrl}/contact`, lastModified: new Date() },
        ...postUrls,
    ];
}