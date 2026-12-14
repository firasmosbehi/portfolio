import Link from 'next/link';

export default function Availability() {
  return (
    <section aria-labelledby="avail-title" className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-8">
      <div className="border border-line rounded-xl bg-surface p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 id="avail-title" className="text-2xl font-semibold tracking-tight">
            Booking DevSecOps contract work
          </h2>
          <p className="mt-2 text-muted max-w-md">
            Security audits, pipeline hardening, Kubernetes platform builds, compliance automation.
            Typical reply within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 h-12 px-5 rounded-lg bg-fill text-on-fill font-semibold shrink-0"
        >
          Book a call <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
