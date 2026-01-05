import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "運営者について",
  description: "タロット占い好きの運営者・瑠璃の紹介ページ",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <span>Profile</span>
          <h2>運営者について</h2>
        </div>
        <div className="section-card">
          <h3>{siteConfig.author}</h3>
          <p>
            占い好きが高じてタロットを学び、今は勝負運と行動の後押しに特化した読み解きを
            行っています。神社巡りをするときは必ず「その場所の空気」と「食の記憶」をセットにし、
            運気が定着する流れを意識しています。
          </p>
          <p>
            午年という節目に向けて、馬にゆかりのある神社を中心に「勝ちたい人が一歩踏み出す」ため
            の情報を丁寧に集めています。読んだ瞬間に心が整うような記事を目指します。
          </p>
        </div>
      </div>
    </section>
  );
}
