import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">{siteConfig.name}</p>
          <p className="footer-tagline">
            勝負運を上げたいあなたへ。タロット視点で神社と開運習慣を案内します。
          </p>
        </div>
        <div>
          <p className="footer-heading">案内</p>
          <ul>
            <li>
              <Link href="/posts">記事一覧</Link>
            </li>
            <li>
              <Link href="/about">運営者について</Link>
            </li>
            <li>
              <Link href="/privacy">プライバシーポリシー</Link>
            </li>
            <li>
              <Link href="/disclaimer">免責事項</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">連絡</p>
          <ul>
            <li>
              <Link href="/contact">お問い合わせ</Link>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {year} {siteConfig.name}</p>
      </div>
    </footer>
  );
}
