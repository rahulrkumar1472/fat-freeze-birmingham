import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/business";

type CtaPanelProps = {
  title: string;
  body: string;
  imageSrc?: string;
};

export function CtaPanel({
  title,
  body,
  imageSrc = "/images/cta-clinic-team.jpg",
}: CtaPanelProps) {
  return (
    <section className="section-space">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 px-6 py-10 text-white sm:px-10">
        <Image
          src={imageSrc}
          alt="Clinic consultation"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-sky-950/55" aria-hidden />
        <div className="relative max-w-3xl">
          <p className="eyebrow text-sky-200">Consultation-first</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-8 text-slate-200">{body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book/" className="btn-primary">
              Book Consultation
            </Link>
            <a href={siteConfig.phoneHref} className="btn-secondary border-slate-500 bg-white/10 text-white hover:bg-white/20">
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
