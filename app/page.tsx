import Link from "next/link";
import PostCard from "@/app/components/PostCard";
import { getLatestPosts } from "@/lib/posts";

export default function Home() {
  const posts = getLatestPosts(6);

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="chip">2026 午年 × 勝負運</p>
            <h1>勝負どころに強い人へ。タロット視点で巡る、馬の神社と開運習慣。</h1>
            <p>
              占い好きが高じてタロットを学んだ運営者・瑠璃が、神社の空気感や周辺グルメ、
              そして一歩踏み出すためのマインドセットを丁寧にまとめています。
            </p>
            <div style={{ marginTop: "22px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link href="/posts" className="button">
                最新記事を読む
              </Link>
              <Link href="/about" className="button">
                運営者について
              </Link>
            </div>
          </div>
          <div className="hero-card">
            <h2>毎週の運気アップメニュー</h2>
            <ul>
              <li>今週の勝負運を上げる神社レポート</li>
              <li>参拝後の開運食と「直会」ガイド</li>
              <li>タロット視点のひと言アドバイス</li>
              <li>2026年午年の行動プランまとめ</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span>Latest</span>
            <h2>最新の記事</h2>
          </div>
          <div className="grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <span>Focus</span>
            <h2>ブログの読みどころ</h2>
          </div>
          <div className="grid">
            <div className="section-card">
              <h3>勝負運のための神社選び</h3>
              <p>
                馬にゆかりのある神社を中心に、階段の雰囲気や境内の空気感まで丁寧にレポート。
                ただの情報まとめではなく、現地の“気配”を伝えることを大切にしています。
              </p>
            </div>
            <div className="section-card">
              <h3>タロット的ひと言アドバイス</h3>
              <p>
                参拝で整えた心を行動につなげるために、タロットの象徴を日常の選択に翻訳。
                迷った時の背中押しにどうぞ。
              </p>
            </div>
            <div className="section-card">
              <h3>参拝後の開運グルメ</h3>
              <p>
                「直会」を意識して、参拝後の食事や甘味を提案。土地の味を楽しむことで運気を
                定着させる流れを作ります。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
