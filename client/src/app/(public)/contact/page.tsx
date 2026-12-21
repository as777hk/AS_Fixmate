import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Contact FixMate Support | Repair Booking Help" },
  description: "Contact FixMate support in Dhaka for repair service coverage, booking assistance and help with an existing repair request.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact FixMate Support | Repair Booking Help",
    description: "Contact FixMate support in Dhaka for repair service coverage, booking assistance and help with an existing repair request.",
    url: "https://as-fixmate.vercel.app/contact",
    siteName: "FixMate",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact FixMate Support | Repair Booking Help",
    description: "Contact FixMate support in Dhaka for repair service coverage, booking assistance and help with an existing repair request.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">Contact & support</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Need help with a repair?</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Contact FixMate about repair-service coverage, booking steps or an existing repair request. For an active booking, keep your request details nearby so the support team can understand the issue.
        </p>
      </header>
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">Call support</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Speak with the support team about service areas, booking assistance and repair progress.</p>
          <a href="tel:+8801711489210" className="mt-4 inline-flex font-semibold text-blue-700">+880 1711-489210</a>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">Email support</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Send a question about a service listing or include your booking reference when asking about an existing repair.</p>
          <a href="mailto:support@fixmate.com.bd" className="mt-4 inline-flex font-semibold text-blue-700">support@fixmate.com.bd</a>
        </article>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-xl font-bold text-slate-950">Find a repair service</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">Review the available smartphone, laptop, air-conditioning and home-appliance service categories before sending a request.</p>
        <Link href="/services" className="mt-4 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">Explore services</Link>
      </section>
    </div>
  );
}
