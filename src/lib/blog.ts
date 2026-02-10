import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogFrontmatter = {
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  date: string;
  author: string;
  readingMinutes: number;
  keywords: string[];
  featuredImage?: string;
  areaSlug?: string;
  faqs?: BlogFaq[];
};

export type BlogPost = {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
};

function parseFrontmatter(fileContents: string, slug: string): BlogPost {
  const { data, content } = matter(fileContents);

  const frontmatter: BlogFrontmatter = {
    title: String(data.title ?? slug),
    description: String(data.description ?? "Fat freezing guidance from our Birmingham clinic."),
    metaTitle: data.metaTitle ? String(data.metaTitle) : undefined,
    metaDescription: data.metaDescription ? String(data.metaDescription) : undefined,
    date: String(data.date ?? "2026-02-10"),
    author: String(data.author ?? "Fat Freezing Clinical Team"),
    readingMinutes: Number(data.readingMinutes ?? 6),
    keywords: Array.isArray(data.keywords) ? data.keywords.map((keyword) => String(keyword)) : [],
    featuredImage: data.featuredImage ? String(data.featuredImage) : undefined,
    areaSlug: data.areaSlug ? String(data.areaSlug) : undefined,
    faqs: Array.isArray(data.faqs)
      ? data.faqs
          .filter((entry) => entry && typeof entry === "object")
          .map((entry) => {
            const item = entry as { question?: unknown; answer?: unknown };
            return {
              question: String(item.question ?? ""),
              answer: String(item.answer ?? ""),
            };
          })
          .filter((item) => item.question && item.answer)
      : undefined,
  };

  return {
    slug,
    frontmatter,
    content,
  };
}

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""));
}

export function getBlogPost(slug: string): BlogPost | null {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf-8");
  return parseFrontmatter(fileContents, slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return getBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => {
      const aTime = new Date(a.frontmatter.date).getTime();
      const bTime = new Date(b.frontmatter.date).getTime();
      return bTime - aTime;
    });
}
