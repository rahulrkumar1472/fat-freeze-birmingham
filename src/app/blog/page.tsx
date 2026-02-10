import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHero } from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";
import { getAllBlogPosts } from "@/lib/blog";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Fat Freezing Blog Birmingham",
  description: "Practical cryolipolysis guides from our Birmingham clinic team.",
  path: "/blog/",
  image: "/images/blog-hero-education.jpg",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
  ]);

  return (
    <>
      <div className="container-med">
        <PageHero
          title="Blog"
          description="Short educational guides to help you understand fat freezing and make informed consultation decisions."
          imageSrc="/images/blog-hero-education.jpg"
          imageAlt="Clinician creating educational treatment notes"
          primaryLabel="Book Consultation"
          primaryHref="/book/"
          secondaryLabel="View Pricing"
          secondaryHref="/pricing/"
        />

        <section className="section-space pt-2">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.slug} className="card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={post.frontmatter.featuredImage ?? "/images/blog-default.jpg"}
                    alt={post.frontmatter.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">{post.frontmatter.date}</p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug text-slate-900">
                    <Link href={`/blog/${post.slug}/`} className="hover:text-sky-700">
                      {post.frontmatter.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-7">{post.frontmatter.description}</p>
                  <Link href={`/blog/${post.slug}/`} className="btn-tertiary mt-4">
                    Read post <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="container-med">
        <CtaPanel
          title="Prefer a personalised answer?"
          body="Book a consultation if you want advice based on your own goals, treatment area, and timeline."
          imageSrc="/images/cta-blog-banner.jpg"
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
