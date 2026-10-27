import type { Metadata } from "next";
import { FAQPage } from "@/components/faq/FAQPage";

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
};

export default function Page() {
  return <FAQPage />;
}
