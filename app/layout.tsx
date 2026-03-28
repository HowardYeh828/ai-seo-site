import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI SEO 內容站",
  description: "用 AI 建立 SEO 內容站、工具頁與聯盟行銷網站",
  openGraph: {
    title: "AI SEO 內容站",
    description: "用 AI 建立 SEO 內容站、工具頁與聯盟行銷網站",
    type: "website",
    locale: "zh_TW",
    url: "https://yourdomain.com",
    siteName: "AI SEO 內容站",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>
        <header className="border-b">
          <div className="mx-auto flex max-w-4xl gap-6 px-6 py-4">
            <Link href="/">首頁</Link>
            <Link href="/blog">文章</Link>
            <Link href="/tools">工具</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </header>

        {children}

        <footer className="mt-16 border-t">
          <div className="mx-auto max-w-4xl px-6 py-6 text-sm text-gray-500">
            © 2026 AI SEO Site
          </div>
        </footer>
      </body>
    </html>
  );
}