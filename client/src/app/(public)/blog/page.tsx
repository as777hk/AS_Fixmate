import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Repair Blog & Guides",
  description: "Practical phone, laptop and home appliance repair tips from FixMate.",
  alternates: { canonical: "/blog" },
};

// The shared FixMate client runtime renders this route inside the public shell.
export default function BlogPage() {
  return null;
}
