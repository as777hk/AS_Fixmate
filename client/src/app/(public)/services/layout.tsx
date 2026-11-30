import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Repair Services",
  description: "Browse FixMate repair services for smartphones, laptops, air conditioners, refrigerators, televisions and other household equipment.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
