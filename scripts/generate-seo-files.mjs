import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const BLOG_DIR = path.join(ROOT_DIR, "content", "blog");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fatfreezebirmingham.co.uk").replace(/\/+$/, "");
const DEFAULT_LASTMOD = process.env.SITEMAP_LASTMOD || "2026-02-10";

/** @typedef {{path: string; changefreq: "daily"|"weekly"|"monthly"|"yearly"; priority: string; lastmod?: string}} SitemapEntry */

/** @type {SitemapEntry[]} */
const staticEntries = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/fat-freezing-birmingham/", changefreq: "weekly", priority: "0.95" },
  { path: "/pricing/", changefreq: "weekly", priority: "0.9" },
  { path: "/book/", changefreq: "weekly", priority: "0.9" },
  { path: "/faqs/", changefreq: "weekly", priority: "0.85" },
  { path: "/contact/", changefreq: "monthly", priority: "0.8" },
  { path: "/blog/", changefreq: "weekly", priority: "0.85" },
  { path: "/fat-freezing-birmingham/abdomen/", changefreq: "monthly", priority: "0.8" },
  { path: "/fat-freezing-birmingham/love-handles/", changefreq: "monthly", priority: "0.8" },
  { path: "/fat-freezing-birmingham/inner-thighs/", changefreq: "monthly", priority: "0.8" },
  { path: "/fat-freezing-birmingham/outer-thighs/", changefreq: "monthly", priority: "0.8" },
  { path: "/fat-freezing-birmingham/upper-arms/", changefreq: "monthly", priority: "0.8" },
  { path: "/fat-freezing-birmingham/bra-back-fat/", changefreq: "monthly", priority: "0.8" },
];

function toAbsoluteUrl(routePath) {
  if (routePath === "/") {
    return `${SITE_URL}/`;
  }

  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  return `${SITE_URL}${normalized}`;
}

function xmlEscape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** @returns {SitemapEntry[]} */
function getBlogEntries() {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .sort((a, b) => a.localeCompare(b))
    .map((fileName) => {
      const fullPath = path.join(BLOG_DIR, fileName);
      const source = fs.readFileSync(fullPath, "utf-8");
      const { data } = matter(source);
      const slug = fileName.replace(/\.mdx$/, "");
      const dateValue = typeof data.date === "string" ? data.date : DEFAULT_LASTMOD;
      const dateOnly = String(dateValue).slice(0, 10);

      return {
        path: `/blog/${slug}/`,
        changefreq: "monthly",
        priority: "0.7",
        lastmod: /^\d{4}-\d{2}-\d{2}$/.test(dateOnly) ? dateOnly : DEFAULT_LASTMOD,
      };
    });
}

/** @param {SitemapEntry[]} entries */
function buildPagesSitemap(entries) {
  const lines = entries.map((entry) => {
    const loc = xmlEscape(toAbsoluteUrl(entry.path));
    const lastmod = xmlEscape(entry.lastmod ?? DEFAULT_LASTMOD);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...lines,
    "</urlset>",
    "",
  ].join("\n");
}

function buildSitemapIndex() {
  const sitemapUrl = xmlEscape(`${SITE_URL}/sitemap-pages.xml`);
  const lastmod = xmlEscape(DEFAULT_LASTMOD);

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <sitemap>",
    `    <loc>${sitemapUrl}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    "  </sitemap>",
    "</sitemapindex>",
    "",
  ].join("\n");
}

function buildRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const blogEntries = getBlogEntries();
  const entries = [...staticEntries, ...blogEntries]
    .map((entry) => ({
      ...entry,
      lastmod: entry.lastmod ?? DEFAULT_LASTMOD,
    }))
    .sort((a, b) => a.path.localeCompare(b.path));

  const pagesSitemapXml = buildPagesSitemap(entries);
  const sitemapIndexXml = buildSitemapIndex();
  const robotsTxt = buildRobotsTxt();

  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-pages.xml"), pagesSitemapXml, "utf-8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapIndexXml, "utf-8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "robots.txt"), robotsTxt, "utf-8");

  console.log(`Generated SEO files for ${entries.length} URLs at ${PUBLIC_DIR}`);
}

main();
