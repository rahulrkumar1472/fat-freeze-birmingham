import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="container-med">
      <section className="section-space">
        <div className="card p-8 text-center sm:p-12">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900">Page not found</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8">
            The page you requested is not available. You can return home or book a consultation.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn-secondary">Home</Link>
            <Link href="/book/" className="btn-primary">Book Consultation</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
