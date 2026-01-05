import { compileMDX } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { AnchorHTMLAttributes, HTMLAttributes } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { getSiteUrl, siteConfig } from "@/lib/site";

const mdxComponents = {
  a: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
  blockquote: (props: HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote {...props} />
  ),
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const url = `${getSiteUrl()}/posts/${post.meta.slug}`;
  return {
    title: post.meta.title,
    description: post.meta.summary,
    openGraph: {
      title: post.meta.title,
      description: post.meta.summary,
      type: "article",
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.summary,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.meta.title,
    description: post.meta.summary,
    datePublished: post.meta.date,
    author: {
      "@type": "Person",
      name: siteConfig.author,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${getSiteUrl()}/posts/${post.meta.slug}`,
    },
  };

  return (
    <article className="section">
      <div className="container blog-layout">
        <div className="post-header">
          <p className="chip">{post.meta.category || "神社紹介"}</p>
          <h1 className="post-title">{post.meta.title}</h1>
          <div className="post-meta">
            <span>{new Date(post.meta.date).toLocaleDateString("ja-JP")}</span>
            {post.meta.location ? <span>{post.meta.location}</span> : null}
            <span>著者: {siteConfig.author}</span>
          </div>
        </div>

        <div className="post-hero">
          <Image
            src={post.meta.heroImage || "/images/placeholder-hero.svg"}
            alt={post.meta.title}
            width={1600}
            height={900}
            priority
            unoptimized
          />
        </div>

        <div className="post-body">{content}</div>

        {post.meta.tags.length ? (
          <div className="tag-row" style={{ marginTop: "18px" }}>
            {post.meta.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        ) : null}

        {post.meta.sources && post.meta.sources.length ? (
          <div className="source-list">
            <h3>参考リンク</h3>
            <ul>
              {post.meta.sources.map((source) => (
                <li key={source}>
                  <a href={source} target="_blank" rel="noreferrer">
                    {source}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div style={{ marginTop: "24px" }}>
          <Link href="/posts" className="button">
            記事一覧へ戻る
          </Link>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
