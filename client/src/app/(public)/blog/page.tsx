import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Repair Guides & Tips | FixMate" },
  description: "Practical guides for smartphone, laptop, AC and home appliance repair, including technician selection and pay-after-service advice.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Repair Guides & Tips | FixMate",
    description: "Practical guides for smartphone, laptop, AC and home appliance repair, including technician selection and pay-after-service advice.",
    url: "https://as-fixmate.vercel.app/blog",
    siteName: "FixMate",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Repair Guides & Tips | FixMate",
    description: "Practical guides for smartphone, laptop, AC and home appliance repair, including technician selection and pay-after-service advice.",
  },
};

const guides = [
  {
    category: "Device care",
    title: "Before You Book: 5 Checks for a Reliable Phone Repair",
    summary: "A few practical questions can help you understand the diagnosis, the parts being used and what is included in the quoted repair.",
    points: [
      "Ask the technician to explain the fault and the checks used to identify it.",
      "Confirm whether a replacement part is original, service-pack or compatible.",
      "Get the repair price and any possible extra charges explained before work begins.",
      "Ask what the warranty covers and how long it lasts.",
      "Test the repaired display, charging, cameras, buttons and affected features before closing the job."
    ]
  },
  {
    category: "Home appliances",
    title: "AC Warning Signs You Should Not Ignore",
    summary: "Weak cooling, unusual sounds, water leaks and changes in energy use can indicate an air-conditioning problem that needs attention.",
    points: [
      "Weak airflow or warm air may point to an airflow, filter or refrigerant issue.",
      "Water dripping indoors can be related to a blocked drain line or a frozen coil.",
      "Grinding, buzzing or repeated clicking should be checked rather than ignored.",
      "A sudden increase in energy use can be a sign that the unit is working inefficiently.",
      "Switch the unit off and seek qualified help if you notice burning smells or electrical symptoms."
    ]
  },
  {
    category: "Customer guide",
    title: "Why Paying After the Repair Makes a Difference",
    summary: "Clear requests, visible job progress and a confirmed final bill help customers understand what happens before payment.",
    points: [
      "Explain the device or appliance issue before a technician accepts the request.",
      "Check whether the booking is requested, accepted, in progress or completed.",
      "Review the final amount confirmed when the repair work is complete.",
      "Use the payment option only after the job is marked completed.",
      "Keep the booking details and payment receipt for future reference."
    ]
  }
];

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">The FixMate Journal</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Practical advice for smarter repairs.</h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Guides for caring for phones, laptops and home appliances, understanding common repair symptoms and making informed service decisions.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {guides.map((guide) => (
          <article key={guide.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{guide.category}</p>
            <h2 className="mt-3 text-xl font-bold leading-snug text-slate-950">{guide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{guide.summary}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              {guide.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-950">Need help choosing a repair service?</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">Browse the service directory to compare repair categories and available listing details before making a request.</p>
        <Link href="/services" className="mt-4 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">Browse repair services</Link>
      </section>
    </div>
  );
}
