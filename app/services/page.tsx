import type { Metadata } from "next";
import { ServicesPage } from "@/components/services/ServicesPage";
import { SERVICES } from "@/lib/services";
import { SITE_URL, breadcrumbSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Trust accounting, legal billing, data analytics, workflow automation, and compliance advisory, purpose-built financial services for law firms.",
  openGraph: {
    title: "Services - Archer Advisory",
    description:
      "Trust accounting, legal billing, data analytics, workflow automation, and compliance advisory for law firms.",
    url: "/services",
  },
  alternates: { canonical: "/services" },
};

/** The service catalogue as an ordered list, so each detail page is
 *  discoverable from the listing in structured data as well as in markup. */
const serviceListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Legal accounting and compliance services",
  itemListElement: SERVICES.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: service.title,
    url: `${SITE_URL}/services/${service.slug}`,
  })),
};

export default function Page() {
  return (
    <>
      <script {...jsonLd(serviceListSchema)} />
      <script
        {...jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ])
        )}
      />
      <ServicesPage />
    </>
  );
}
