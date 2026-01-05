import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostMeta = {
  title: string;
  slug: string;
  date: string;
  summary: string;
  tags: string[];
  category?: string;
  heroImage?: string;
  location?: string;
  sources?: string[];
};

export type PostData = {
  meta: PostMeta;
  content: string;
};

const postsDirectory = path.join(process.cwd(), "content", "posts");

function normalizeStringArray(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String);
  return [String(value)];
}

function normalizeMeta(data: Record<string, unknown>, slug: string): PostMeta {
  return {
    title: String(data.title || slug),
    slug,
    date: String(data.date || new Date().toISOString()),
    summary: String(data.summary || ""),
    tags: normalizeStringArray(data.tags),
    category: data.category ? String(data.category) : undefined,
    heroImage: data.heroImage ? String(data.heroImage) : undefined,
    location: data.location ? String(data.location) : undefined,
    sources: normalizeStringArray(data.sources),
  };
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): PostData | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return {
    meta: normalizeMeta(data as Record<string, unknown>, slug),
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is PostData => Boolean(post))
    .map((post) => post.meta);

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getLatestPosts(limit = 6): PostMeta[] {
  return getAllPosts().slice(0, limit);
}
