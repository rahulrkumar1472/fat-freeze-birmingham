import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/business";

type PageHeroProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function PageHero({
  title,
  description,
  imageSrc,
  imageAlt,
  primaryLabel = "Book Consultation",
  primaryHref = "/book/",
  secondaryLabel = "Call 0330 053 5015",
  secondaryHref = siteConfig.phoneHref,
}: PageHeroProps) {
  const secondaryIsPhone = secondaryHref.startsWith("tel:");

  return (
    <section className="section-space pb-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={primaryHref} className="btn-primary">
              {primaryLabel}
            </Link>
            {secondaryIsPhone ? (
              <a href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </a>
            ) : (
              <Link href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_50px_-34px_rgba(15,23,42,0.55)]">
          <div className="relative aspect-[4/3] w-full">
            <Image src={imageSrc} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent px-5 py-4 text-sm font-semibold text-white">
            1 Colmore Row, Birmingham B3 2BJ
          </div>
        </div>
      </div>
    </section>
  );
}
