import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";
import "./reference-home.css";

const title = "FixMate — Trusted repair help, one click away";
const description = "Find trusted device and home appliance repair professionals. Follow every repair step and pay only after the work is complete.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  metadataBase: new URL("https://as-fixmate.vercel.app"),
  title: { default: title, template: "%s | FixMate" },
  description,
  applicationName: "FixMate",
  icons: { icon: "/images/repair-placeholder.svg" },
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

export const viewport: Viewport = { themeColor: "#1d2340", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>;
}
