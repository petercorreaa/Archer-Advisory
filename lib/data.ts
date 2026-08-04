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
// TODO: awaiting real figures from client — end/suffix below are unused
// placeholders while `placeholder: true`; the UI renders "[NUMBER]" instead
// of animating a count-up until real numbers are supplied.
export const STATS = [
  { end: 0, suffix: "", label: "Firms Served", placeholder: true },
  { end: 0, suffix: "", label: "Spot Audits Completed", placeholder: true },
  { end: 0, suffix: "", label: "Average Reduction in Accounting Time", placeholder: true },
] as const;
