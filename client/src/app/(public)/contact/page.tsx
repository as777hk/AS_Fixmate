import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact FixMate Support",
  description: "Contact FixMate support by phone or email and find the Dhaka support office.",
  alternates: { canonical: "/contact" },
};

// The shared FixMate client runtime renders this route inside the public shell.
export default function ContactPage() {
  return null;
}
