export const siteConfig = {
  name: "天馬のタロットログ",
  description:
    "午年×勝負運をテーマに、神社・開運食・成功法則をタロット視点で綴る専門ブログ。",
  author: "瑠璃",
  email: "contact@heavenly-horse.jp",
  socials: {
    x: "https://x.com/",
    instagram: "https://www.instagram.com/",
  },
};

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}
