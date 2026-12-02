import type { Metadata } from "next";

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

// The shared FixMate client runtime renders this route inside the public shell.
export default function ContactPage() {
  return null;
}
