import type { Metadata, Viewport } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FixMateDemoRuntime } from "@/components/fixmate-demo-root";
import "./globals.css";

const title = "FixMate — Trusted repair help, one click away";
const description = "Find trusted device and home appliance repair professionals. Follow every repair step and pay only after the work is complete.";
const shellMarkup = readFileSync(join(process.cwd(), "public/fixmate-demo-shell.html"), "utf8");
const initialViewport = "<div id=\"skeletonLoaderView\">\n  <section class=\"relative overflow-hidden bg-slate-900 text-white\">\n    <div class=\"mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16\">\n      <div class=\"space-y-5 lg:col-span-7\">\n        <p class=\"inline-flex rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-200\">PAY ONLY AFTER YOUR DEVICE IS FIXED · DHAKA METRO & BEYOND</p>\n        <h1 class=\"font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl\">Broken Device? Get It Fixed by <span class=\"bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent\">Verified Technicians.</span></h1>\n        <p class=\"max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg\">Book trusted repair specialists, follow every repair stage and pay only after the job is completed.</p>\n        <div class=\"grid max-w-lg grid-cols-3 gap-3 pt-2\">\n          <div class=\"rounded-xl border border-slate-700 bg-slate-800/80 p-3\"><p class=\"text-xl font-extrabold\">100%</p><p class=\"text-xs text-slate-400\">Pay After Completion</p></div>\n          <div class=\"rounded-xl border border-slate-700 bg-slate-800/80 p-3\"><p class=\"text-xl font-extrabold text-amber-300\">4.9 ★</p><p class=\"text-xs text-slate-400\">Customer Rating</p></div>\n          <div class=\"rounded-xl border border-slate-700 bg-slate-800/80 p-3\"><p class=\"text-xl font-extrabold text-emerald-300\">180 Days</p><p class=\"text-xs text-slate-400\">Service Warranty</p></div>\n        </div>\n      </div>\n      <div class=\"lg:col-span-5\"><div class=\"overflow-hidden rounded-3xl border-2 border-slate-700 bg-slate-800 shadow-2xl\"><img src=\"/images/fixmate-hero.jpg\" alt=\"FixMate repair technician\" fetchpriority=\"high\" decoding=\"async\" class=\"h-[300px] w-full object-cover sm:h-[360px]\"/></div></div>\n    </div>\n  </section>\n  <section class=\"mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8\"><div class=\"mb-7 flex flex-wrap items-end justify-between gap-4\"><div><p class=\"text-xs font-bold uppercase tracking-wider text-blue-600\">Recently Approved & Available</p><h2 class=\"mt-1 text-2xl font-extrabold sm:text-3xl\">Featured Repair Services</h2></div><span class=\"text-sm text-slate-500\">Preparing verified listings…</span></div><div class=\"grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3\"><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article><article class=\"overflow-hidden rounded-2xl border border-slate-200 bg-white\"><div class=\"h-44 animate-pulse bg-slate-200\"></div><div class=\"space-y-3 p-5\"><div class=\"h-4 w-2/3 animate-pulse rounded bg-slate-200\"></div><div class=\"h-3 w-full animate-pulse rounded bg-slate-100\"></div><div class=\"h-3 w-5/6 animate-pulse rounded bg-slate-100\"></div><div class=\"mt-5 h-9 w-28 animate-pulse rounded-lg bg-slate-200\"></div></div></article></div></section>\n  <section class=\"border-y border-slate-200 bg-white py-12\"><div class=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8\"><h2 class=\"mb-8 text-center text-2xl font-extrabold sm:text-3xl\">How FixMate Works</h2><div class=\"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4\"><div class=\"rounded-2xl bg-slate-50 p-5\"><b>1 · Find a Service</b><p class=\"mt-2 text-sm text-slate-600\">Choose a verified technician and repair service.</p></div><div class=\"rounded-2xl bg-slate-50 p-5\"><b>2 · Send a Request</b><p class=\"mt-2 text-sm text-slate-600\">Share your device issue and preferred time.</p></div><div class=\"rounded-2xl bg-slate-50 p-5\"><b>3 · Technician Fixes It</b><p class=\"mt-2 text-sm text-slate-600\">Track the repair from accepted to completed.</p></div><div class=\"rounded-2xl bg-slate-50 p-5\"><b>4 · Pay After Completion</b><p class=\"mt-2 text-sm text-slate-600\">Pay securely when the repair is finished.</p></div></div></div></section>\n  <section class=\"mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8\"><p class=\"text-center text-xs font-bold uppercase tracking-wider text-blue-600\">Popular Repair Categories</p><h2 class=\"mt-1 text-center text-2xl font-extrabold sm:text-3xl\">What Do You Need Fixed?</h2><p class=\"mt-2 text-center text-sm text-slate-500\">Smartphone · Laptop & PC · AC · Refrigerator · TV · Washing Machine · Electrical</p></section>\n  <section class=\"bg-slate-50 py-12\"><div class=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8\"><h2 class=\"text-2xl font-extrabold\">Repair Without the Worry</h2><p class=\"mt-2 max-w-2xl text-sm text-slate-600\">Verified professionals, transparent repair progress and payment after completion.</p></div></section>\n  <section id=\"blog\" class=\"mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8\"><p class=\"text-xs font-bold uppercase tracking-wider text-blue-600\">FixMate Insights</p><h2 class=\"mt-1 text-2xl font-extrabold\">Repair Tips & Practical Guides</h2><div class=\"mt-6 grid grid-cols-1 gap-5 md:grid-cols-3\"><article class=\"rounded-2xl border border-slate-200 bg-white p-5\"><h3 class=\"font-bold\">Before You Book: 5 Checks for a Reliable Phone Repair</h3><p class=\"mt-2 text-sm text-slate-500\">Know what to ask about parts, warranty and final testing.</p></article><article class=\"rounded-2xl border border-slate-200 bg-white p-5\"><h3 class=\"font-bold\">AC Warning Signs You Should Not Ignore</h3><p class=\"mt-2 text-sm text-slate-500\">Weak cooling, unusual noise and water leaks deserve attention.</p></article><article class=\"rounded-2xl border border-slate-200 bg-white p-5\"><h3 class=\"font-bold\">Why Paying After the Repair Makes a Difference</h3><p class=\"mt-2 text-sm text-slate-500\">Transparent requests and payment after completion.</p></article></div></section>\n  <section id=\"contact\" class=\"border-y border-slate-200 bg-white py-12\"><div class=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8\"><p class=\"text-xs font-bold uppercase tracking-wider text-blue-600\">Contact & Support</p><h2 class=\"mt-1 text-2xl font-extrabold\">Need Help With a Repair?</h2><p class=\"mt-2 max-w-2xl text-sm text-slate-600\">Browse available services or sign in to follow an existing repair request and access your booking details.</p></div></section>\n</div>";
const shellWithInitialContent = shellMarkup.replace(
  '<main id="appViewport" class="flex-1 flex flex-col"></main>',
  '<main id="appViewport" class="flex-1 flex flex-col" aria-busy="true">' + initialViewport + '</main>'
);

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  metadataBase: new URL("https://as-fixmate.vercel.app"),
  title: { default: title, template: "%s | FixMate" },
  description,
  applicationName: "FixMate",
  icons: {
    icon: [{ url: "/fixmate-brand-icon.svg?v=3", type: "image/svg+xml" }],
    shortcut: ["/fixmate-brand-icon.svg?v=3"],
  },
  openGraph: {
    title,
    description: "Clear repair requests, reviewed professionals and pay-after-service checkout.",
    url: "https://as-fixmate.vercel.app/",
    siteName: "FixMate",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = { themeColor: "#2563eb", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  void children;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/fixmate-demo.js" as="script" fetchPriority="high" />
        <link rel="preload" href="/images/fixmate-hero.jpg" as="image" fetchPriority="high" />
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-200">
        <div dangerouslySetInnerHTML={{ __html: shellWithInitialContent }} />
        <FixMateDemoRuntime />
      </body>
    </html>
  );
}
