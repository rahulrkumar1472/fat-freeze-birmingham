import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/blog/MdxComponents";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { buildMetadata } from "@/lib/seo";
import { getAllBlogPosts, getBlogPost, getBlogSlugs } from "@/lib/blog";
import { getArticleSchema, getBreadcrumbSchema, getFaqSchema } from "@/lib/schema";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return buildMetadata({
      title: "Blog Post Not Found | Fat Freezing Birmingham",
      description: "This article could not be found.",
      path: `/blog/${slug}/`,
    });
  }

  return buildMetadata({
    title: post.frontmatter.metaTitle ?? `${post.frontmatter.title} | Fat Freezing Birmingham`,
    description: post.frontmatter.metaDescription ?? post.frontmatter.description,
    path: `/blog/${post.slug}/`,
    image: post.frontmatter.featuredImage ?? "/images/blog-default.jpg",
  });
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getAllBlogPosts()
    .filter((entry) => entry.slug !== slug)
    .slice(0, 3);

  const relatedAreaPath = post.frontmatter.areaSlug
    ? `/fat-freezing-birmingham/${post.frontmatter.areaSlug}/`
    : "/fat-freezing-birmingham/";

  const articleSchema = getArticleSchema({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${post.slug}/`,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.date,
    image: post.frontmatter.featuredImage ?? "/images/blog-default.jpg",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: post.frontmatter.title, path: `/blog/${post.slug}/` },
  ]);

  const faqSchema = post.frontmatter.faqs?.length ? getFaqSchema(post.frontmatter.faqs) : null;

  return (
    <>
      <div className="container-med">
        <section className="section-space pb-8">
          <article className="card overflow-hidden">
            <div className="relative aspect-[16/7] w-full">
              <Image
                src={post.frontmatter.featuredImage ?? "/images/blog-default.jpg"}
                alt={post.frontmatter.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <p className="eyebrow border-sky-300 bg-sky-200/20 text-sky-100">Birmingham Guide</p>
                <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-5xl">{post.frontmatter.title}</h1>
                <p className="mt-3 text-sm text-sky-100">
                  {post.frontmatter.date} • {post.frontmatter.readingMinutes} min read
                </p>
              </div>
            </div>

            <div className="px-6 py-8 sm:px-10">
              <p className="text-lg leading-8 text-slate-700">{post.frontmatter.description}</p>

              <div className="card-soft mt-8 p-5 sm:p-6">
                <p className="text-base font-semibold text-slate-900">Book consultation</p>
                <p className="mt-2 text-sm leading-7">Need advice tailored to your body area and goals? Book a consultation with our Birmingham team.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/book/" className="btn-primary">Book Consultation</Link>
                  <a href="tel:03300535015" className="btn-secondary">Call 0330 053 5015</a>
                </div>
              </div>

              <div className="prose-area mt-8">
                <MDXRemote source={post.content} components={mdxComponents} />
              </div>

              <div className="card-soft mt-8 p-5 sm:p-6">
                <p className="text-base font-semibold text-slate-900">Next steps</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/fat-freezing-birmingham/" className="btn-secondary">Main Treatment Page</Link>
                  <Link href={relatedAreaPath} className="btn-secondary">Relevant Area Page</Link>
                  <Link href="/pricing/" className="btn-secondary">Pricing</Link>
                </div>
              </div>

              {post.frontmatter.faqs?.length ? (
                <section className="mt-10">
                  <h2 className="text-2xl font-semibold text-slate-900">FAQs</h2>
                  <div className="mt-4">
                    <FaqAccordion items={post.frontmatter.faqs} />
                  </div>
                </section>
              ) : null}
            </div>
          </article>
        </section>

        {relatedPosts.length ? (
          <section className="section-space pt-0">
            <h2 className="text-3xl font-semibold text-slate-900">Related Posts</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedPosts.map((entry) => (
                <article key={entry.slug} className="card overflow-hidden">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={entry.frontmatter.featuredImage ?? "/images/blog-default.jpg"}
                      alt={entry.frontmatter.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold leading-snug text-slate-900">
                      <Link href={`/blog/${entry.slug}/`} className="hover:text-sky-700">
                        {entry.frontmatter.title}
                      </Link>
                    </h3>
                    <Link href={`/blog/${entry.slug}/`} className="btn-tertiary mt-3">
                      Read post <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <div className="container-med">
        <CtaPanel
          title="Book your consultation"
          body="If this article matches your goals, we can review suitability and treatment options at your Birmingham consultation."
          imageSrc="/images/cta-blog-banner.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} /> : null}
    </>
  );
}
