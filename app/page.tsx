import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { breadcrumbSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Legal Accounting & Compliance for Law Firms",
  description:
    "Archer Advisory delivers trust accounting, AML compliance, legal billing, and financial management services built exclusively for law firms.",
  openGraph: {
    title: "Archer Advisory - Legal Accounting & Compliance for Law Firms",
    description:
      "Trust accounting, AML compliance, legal billing, and financial management advisory, built exclusively for law firms.",
    url: "/",
  },
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <script {...jsonLd(breadcrumbSchema([{ name: "Home", path: "/" }]))} />
      <HomePage />
    </>
  );
}
