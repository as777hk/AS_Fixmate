import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Device & Appliance Repair Services in Dhaka | FixMate" },
  description: "Browse smartphone, laptop, AC, refrigerator, TV, washing machine and electrical repair services in Dhaka. Compare service details before booking with FixMate.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Device & Appliance Repair Services in Dhaka | FixMate",
    description: "Browse smartphone, laptop and home-appliance repair services in Dhaka. Compare service details before booking.",
    url: "https://as-fixmate.vercel.app/services",
    siteName: "FixMate",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Device & Appliance Repair Services in Dhaka | FixMate",
    description: "Browse repair categories and compare service details before booking.",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
