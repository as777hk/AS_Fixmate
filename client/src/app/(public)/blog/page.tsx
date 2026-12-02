import type { Metadata } from "next";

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

// The shared FixMate client runtime renders this route inside the public shell.
export default function BlogPage() {
  return null;
}
