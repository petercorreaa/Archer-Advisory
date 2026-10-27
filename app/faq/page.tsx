import type { Metadata } from "next";
import { FAQPage } from "@/components/faq/FAQPage";
import { breadcrumbSchema, faqPageSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about lawyer trust accounts, three-way reconciliations, Law Society spot audits and compliance reviews, AML compliance, and working with Archer Advisory.",
  openGraph: {
    title: "FAQ - Archer Advisory",
    description:
      "Common questions about trust accounting, three-way reconciliations, Law Society audits, and AML compliance, answered honestly.",
    url: "/faq",
  },
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return (
    <>
      <script {...jsonLd(faqPageSchema())} />
      <script
        {...jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ])
        )}
      />
      <FAQPage />
    </>
  );
}
