import Link from "next/link";
import { areaMenuItems, headerNav, siteConfig } from "@/data/business";

function DesktopDropdown() {
  return (
    <div className="group relative">
      <Link
        href="/fat-freezing-birmingham/"
        className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:text-sky-700"
      >
        Fat Freezing
        <span aria-hidden>▾</span>
      </Link>
      <div className="pointer-events-none absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
        {areaMenuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container-med flex h-20 items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-3 rounded-md px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-teal-500 text-sm font-bold text-white">
            FF
          </span>
          <span>
            <span className="block text-sm font-semibold text-slate-900">Fat Freezing Birmingham</span>
            <span className="block text-xs text-slate-500">Cryolipolysis Clinic</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {headerNav.map((item) => {
            if (item.label === "Fat Freezing") {
              return <DesktopDropdown key={item.label} />;
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:text-sky-700"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="btn-secondary"
            aria-label={`Call ${siteConfig.phone}`}
          >
            Call {siteConfig.phone}
          </a>
          <Link href="/book/" className="btn-primary">
            Book Consultation
          </Link>
        </div>

        <Link href="/book/" className="btn-primary md:hidden">
          Book
        </Link>
      </div>

      <div className="border-t border-slate-200 bg-white lg:hidden">
        <div className="container-med py-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <Link href="/" className="chip-link">Home</Link>
            <details className="group relative">
              <summary className="chip-link list-none">Fat Freezing ▾</summary>
              <div className="absolute left-0 top-9 z-40 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {areaMenuItems.map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-lg px-2 py-2 text-slate-700 hover:bg-sky-50 hover:text-sky-700">
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
            <Link href="/pricing/" className="chip-link">Pricing</Link>
            <Link href="/faqs/" className="chip-link">FAQs</Link>
            <Link href="/blog/" className="chip-link">Blog</Link>
            <Link href="/contact/" className="chip-link">Contact</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
