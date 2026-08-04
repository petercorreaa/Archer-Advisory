export type Service = {
  slug: string;
  n: string;
  title: string;
  teaser: string;
  description: string;
  outcomes: string[];
  imgUrl: string;
};

/** Shared service catalogue — used by the homepage preview, the /services
 * listing, and each /services/[slug] detail page. Single source of truth. */
export const SERVICES: Service[] = [
  {
    slug: "trust-accounting-reconciliation",
    n: "01",
    title: "Trust Accounting & Reconciliation",
    teaser:
      "Monthly three-way reconciliations, Law Society compliance, matter-level reporting, and audit-ready ledgers, keeping your firm perpetually examination-ready.",
    description:
      "Comprehensive monthly and quarterly reconciliation services keeping your client trust accounts perpetually audit-ready. We work within your practice management system to reconcile matter-level balances to the day.",
    outcomes: [
      "Monthly three-way reconciliations (bank × ledger × matter balances)",
      "Law Society compliance across all trust and escrow accounts",
      "Matter-level trust transaction reporting",
      "Audit-ready workpapers prepared quarterly",
      "Audit preparation and support",
      "Client disbursement tracking and historical reporting",
    ],
    imgUrl: "https://images.unsplash.com/photo-1707157284454-553ef0a4ed0d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "legal-billing-matter-management",
    n: "02",
    title: "Legal Billing & Matter Management",
    // TODO: confirm e-billing terminology with client — may replace with
    // "ticketing, cost capture, invoicing, and collections workflow"
    // TODO: confirm LEDES terminology with client — client believes this may
    // refer to legal aid billing rather than the LEDES e-billing standard
    teaser:
      "Timekeeping oversight, billing rate strategy, LEDES e-billing, and collections workflow integrated seamlessly across your practice management stack.",
    description:
      "End-to-end billing oversight from timekeeper rate setting to LEDES e-billing submission and collections follow-up. We integrate with your DMS and practice management platform to eliminate billing friction and capture revenue that would otherwise be written off.",
    outcomes: [
      "Timekeeper rate analysis and market benchmarking",
      "LEDES e-billing setup and client portal management",
      "Pre-bill review workflows and write-off tracking",
      "Collections ageing reports and follow-up protocols",
      "Matter profitability analysis per engagement",
      "WIP and accounts receivable dashboard reporting",
    ],
    imgUrl: "https://images.unsplash.com/photo-1775144657566-e5b093073baf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "data-analytics-reporting",
    n: "03",
    title: "Data Analytics & Reporting",
    teaser:
      "Custom KPIs, profitability analysis by matter and practice group, utilization dashboards, and partner compensation modeling built for the boardroom.",
    description:
      "Custom financial intelligence built for law firm leadership, from practice group profitability to partner compensation models. We build the dashboards your managing partner can actually use and the reports your finance committee can act on.",
    outcomes: [
      "Custom KPI frameworks for firm management reporting",
      "Profitability analysis by matter, client, and practice group",
      "Utilisation and realisation rate dashboards",
      "Partner compensation and equity draw modelling",
      "Year-over-year trend analysis and revenue forecasting",
      "Presentation-ready boardroom reporting packs",
    ],
    imgUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "workflow-automation",
    n: "04",
    title: "Workflow Automation",
    teaser:
      "Integration-led automation connecting practice management, accounting, and compliance systems, eliminating manual handoffs and reducing exposure to human error.",
    description:
      "Integration-led automation connecting your practice management, accounting, billing, and compliance systems. We design and implement the workflows that eliminate manual handoffs, reduce reconciliation errors, and free your staff for higher-value work.",
    outcomes: [
      "Practice management ↔ accounting integration (Clio, MyCase, Cosmolex)",
      "Automated trust account reconciliation workflows",
      "E-billing submission automation for LEDES clients",
      "Document generation and engagement letter automation",
      "Compliance alert and exception reporting systems",
      "Staff onboarding support and system training documentation",
    ],
    imgUrl: "https://images.unsplash.com/photo-1762340277219-17cba0c9bca0?auto=format&fit=crop&w=1200&q=80",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
