import Link from "next/link";
import { areaMenuItems, footerNav, globalDisclaimers, siteConfig } from "@/data/business";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="container-med py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-white">Fat Freezing Birmingham</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">
              Consultation-led cryolipolysis in Birmingham with clear advice, transparent pricing, and realistic treatment planning.
            </p>
            <div className="mt-5 rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-sm">
              <p className="font-semibold text-white">Clinic Details</p>
              <p className="mt-2">{siteConfig.addressLine}</p>
              <p>Phone: {siteConfig.phone}</p>
            </div>
            <Link href="/book/" className="btn-primary mt-5">
              Book Consultation
            </Link>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Navigation</p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-md text-slate-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Treatment Areas</p>
            <ul className="mt-4 space-y-2 text-sm">
              {areaMenuItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-md text-slate-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900/70 p-4 text-xs leading-6 text-slate-300">
          <p>{globalDisclaimers.medical}</p>
          <p className="mt-2">{globalDisclaimers.suitability}</p>
          <p className="mt-2">{globalDisclaimers.outcomes}</p>
        </div>
      </div>
    </footer>
  );
}
