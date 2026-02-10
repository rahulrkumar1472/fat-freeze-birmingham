import Link from "next/link";
import { siteConfig } from "@/data/business";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-10px_30px_-22px_rgba(2,6,23,0.8)] backdrop-blur md:hidden">
      <div className="container-med flex items-center gap-3 px-0">
        <a href={siteConfig.phoneHref} className="btn-secondary flex-1 text-center" aria-label={`Call ${siteConfig.phone}`}>
          Call
        </a>
        <Link href="/book/" className="btn-primary flex-1 text-center" aria-label="Book Consultation">
          Book
        </Link>
      </div>
    </div>
  );
}
