import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";
import { breadcrumbSchema, jsonLd, serviceSchema } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title, // layout template appends " - Archer Advisory"
    description: service.description,
    openGraph: {
      title: `${service.title} - Archer Advisory`,
      description: service.description,
      url: `/services/${slug}`,
    },
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <script {...jsonLd(serviceSchema(service))} />
      <script
        {...jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${slug}` },
          ])
        )}
      />
      <ServiceDetailPage service={service} otherServices={otherServices} />
    </>
  );
}
