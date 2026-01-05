import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">✦</span>
          <span className="logo-text">{siteConfig.name}</span>
        </Link>
        <nav className="nav">
          <Link href="/posts">記事一覧</Link>
          <Link href="/about">運営者について</Link>
          <Link href="/contact">お問い合わせ</Link>
          <Link href="/booking" className="nav-cta">
            タロット相談
          </Link>
        </nav>
      </div>
    </header>
  );
}
