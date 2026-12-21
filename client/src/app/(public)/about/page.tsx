import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search, ShieldCheck, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "About FixMate | Trusted Repair Help in Dhaka" },
  description: "Learn about FixMate, a repair-service platform that helps customers discover reviewed services, follow job progress and pay after completion.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About FixMate | Trusted Repair Help in Dhaka",
    description: "Discover how FixMate makes repair services easier to find, follow and pay for after completion.",
    url: "https://as-fixmate.vercel.app/about",
    siteName: "FixMate",
    type: "website",
  },
};

const audiences = [
  { title: "Customers", text: "Browse reviewed services, explain the issue, follow booking updates and pay after the repair is complete.", icon: Search },
  { title: "Technicians", text: "Publish service listings, respond to requests, manage assigned jobs and confirm the final repair amount.", icon: Wrench },
  { title: "A clearer repair journey", text: "Service review, visible status updates and payment after completion help everyone understand the next step.", icon: ShieldCheck },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-300">About FixMate</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">Repair help built around clarity and trust.</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            FixMate helps people find device and home-appliance repair services, follow each job update and pay only after the repair is completed.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">What we do</p>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-3xl">Make the repair process easier to understand.</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Finding a repair professional should not mean guessing about service details, job progress or when payment is due. FixMate brings service discovery, booking updates and the final payment step into one clear journey.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Customers can compare reviewed service listings, technicians can manage incoming work, and administrators can review services and monitor platform activity.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/how-it-works" className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700">
              See how it works <ArrowUpRight size={16} className="ml-2" />
            </Link>
            <Link href="/services" className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50">
              Explore services
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {audiences.map(({ title, text, icon: Icon }, index) => (
            <article key={title} className={index === 2 ? "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2" : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} /></span>
              <h3 className="mt-3 font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div><p className="text-xs font-bold uppercase tracking-wider text-blue-600">01 · Discover</p><h2 className="mt-2 font-bold text-slate-950">Compare service details</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Browse available repair categories and reviewed listings.</p></div>
          <div><p className="text-xs font-bold uppercase tracking-wider text-blue-600">02 · Track</p><h2 className="mt-2 font-bold text-slate-950">Follow repair progress</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">See when a request is accepted, in progress and completed.</p></div>
          <div><p className="text-xs font-bold uppercase tracking-wider text-blue-600">03 · Pay</p><h2 className="mt-2 font-bold text-slate-950">Pay after completion</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Review the final amount and pay after the job is marked complete.</p></div>
        </div>
      </section>
    </>
  );
}
