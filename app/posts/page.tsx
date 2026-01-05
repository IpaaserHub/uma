import PostCard from "@/app/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "記事一覧",
  description: "午年×勝負運の神社と開運習慣の記事一覧",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <span>Archive</span>
          <h2>記事一覧</h2>
        </div>
        <div className="grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
