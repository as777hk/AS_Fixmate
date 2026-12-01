import type { Metadata, Viewport } from "next";
import { FixMateDemoRoot } from "@/components/fixmate-demo-root";
import "./globals.css";

const title = "FixMate — Trusted repair help, one click away";
const description = "Find trusted device and home appliance repair professionals. Follow every repair step and pay only after the work is complete.";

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
  return <html lang="en" suppressHydrationWarning><body><FixMateDemoRoot /></body></html>;
}
