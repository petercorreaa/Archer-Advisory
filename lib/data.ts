/** Shared integration partner logos — used on Home (marquee) and Footer. */
export const PARTNERS = [
  { name: "ADP", logo: "/logos/adp.png" },
  { name: "Ceridian", logo: "/logos/ceridian.png" },
  { name: "Clio", logo: "/logos/clio.png" },
  { name: "Wagepoint", logo: "/logos/wagepoint.png" },
  { name: "Xero", logo: "/logos/xero.png" },
  { name: "QuickBooks", logo: "/logos/quickbooks.png" },
];

/** Shared stat figures used on Home and About. Update here to propagate everywhere. */
export const STATS = [
  { end: 100, suffix: "+", label: "Law Firms Served", placeholder: false },
] as const;
