import type { Metadata, Viewport } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FixMateDemoRuntime } from "@/components/fixmate-demo-root";
import "./globals.css";

const title = "FixMate — Trusted repair help, one click away";
const description = "Find trusted device and home appliance repair professionals. Follow every repair step and pay only after the work is complete.";
const shellMarkup = readFileSync(join(process.cwd(), "public/fixmate-demo-shell.html"), "utf8");
const viewportMarker = '<main id="appViewport" class="flex-1 flex flex-col"></main>';
const shellParts = shellMarkup.split(viewportMarker);
if (shellParts.length !== 2) {
  throw new Error("FixMate shell is missing its app viewport marker.");
}
const shellBeforeViewport = shellParts[0];
const shellAfterViewport = shellParts[1];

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
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5HV58Q9D"></script>
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/fixmate-demo.js" as="script" fetchPriority="high" />
        <link rel="preload" href="/images/fixmate-hero.jpg" as="image" fetchPriority="high" />
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-200">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shellBeforeViewport }} />
        <main id="appViewport" className="flex-1 flex flex-col">{children}</main>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shellAfterViewport }} />
        <FixMateDemoRuntime />
      </body>
    </html>
  );
}
