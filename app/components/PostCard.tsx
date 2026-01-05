import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="post-card">
      <Link href={`/posts/${post.slug}`} className="post-card-inner">
        <div className="post-card-meta">
          <span className="chip">{post.category || "神社紹介"}</span>
          <span className="date">{new Date(post.date).toLocaleDateString("ja-JP")}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <div className="tag-row">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      </Link>
    </article>
  );
}
