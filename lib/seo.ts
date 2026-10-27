import { FAQ_CATEGORIES } from "@/content/faq";
import type { PostMeta } from "@/lib/blog";
import { SERVICES, type Service } from "@/lib/services";

/** Canonical origin, no trailing slash. Overridden per environment. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://archeradvisory.com";

export const SITE_NAME = "Archer Advisory";

/**
 * Last substantive copy revision, used as `lastModified` for the routes whose
 * content is hand-written rather than dated. Bump this when page copy changes;
 * using `new Date()` instead would churn every sitemap entry on every deploy.
 */
export const SITE_REVISED = new Date("2026-10-27");

/** Firm NAP details — keep in step with the contact cards on /contact. */
const FIRM = {
  email: "welcome@archeradvisory.ca",
  phone: "+1-289-536-4669",
  addressRegion: "ON",
  addressCountry: "CA",
  linkedIn: "https://www.linkedin.com/company/archer-advisory-corp/",
} as const;

/** Resolve a site-relative path to an absolute URL. */
function abs(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

// ── Script tag helper ──────────────────────────────────────────────────────

/**
 * Spread onto a native `<script>` to emit JSON-LD. `<` is escaped to its
 * unicode form so a stray HTML tag inside any copy string cannot break out
 * of the script element, per the Next.js JSON-LD guide.
 */
export function jsonLd(schema: object): {
  type: "application/ld+json";
  dangerouslySetInnerHTML: { __html: string };
} {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
    },
  };
}

// ── Sitewide entities (rendered once, in the root layout) ─────────────────

const ORG_ID = `${SITE_URL}/#organization`;

/** Publisher stub — referenced by Article/Service rather than repeated. */
const ORG_REF = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME };

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: abs("/logo-orange.png"),
    image: abs("/opengraph-image"),
    description:
      "Legal accounting and compliance advisory for Canadian law firms: trust accounting, three-way reconciliations, Law Society audit support, AML compliance, and legal billing.",
    email: FIRM.email,
    telephone: FIRM.phone,
    foundingDate: "2023",
    address: {
      "@type": "PostalAddress",
      addressRegion: FIRM.addressRegion,
      addressCountry: FIRM.addressCountry,
    },
    areaServed: { "@type": "Country", name: "Canada" },
    sameAs: [FIRM.linkedIn],
    serviceType: SERVICES.map((s) => s.title),
    knowsAbout: [
      "Lawyer trust accounting",
      "Law Society compliance",
      "Three-way trust reconciliation",
      "Law Society spot audits and trust examinations",
      "Legal bookkeeping",
      "Anti-money laundering compliance for law firms",
      "Legal billing and matter management",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-CA",
    publisher: ORG_REF,
  };
}

// ── Per-page entities ─────────────────────────────────────────────────────

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: abs(crumb.path),
    })),
  };
}

/** Every question on /faq, flattened out of its category grouping. */
export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${abs("/faq")}#faq`,
    inLanguage: "en-CA",
    mainEntity: FAQ_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      }))
    ),
  };
}

export function articleSchema(post: PostMeta) {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    inLanguage: "en-CA",
    // `post.coverImage` points at files that do not exist in /public, so the
    // generated OG image stands in until real cover art is supplied.
    image: abs("/opengraph-image"),
    author: { "@type": "Organization", name: post.author },
    publisher: ORG_REF,
  };
}

export function serviceSchema(service: Service) {
  const url = abs(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: ORG_REF,
    areaServed: { "@type": "Country", name: "Canada" },
    audience: {
      "@type": "Audience",
      audienceType: "Law firms and legal practitioners in Canada",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} - what's included`,
      itemListElement: service.outcomes.map((outcome) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: outcome },
      })),
    },
  };
}
