export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  title: string;
  items: FAQItem[];
};

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    items: [
      {
        id: "gs-1",
        question: "What types of law firms do you work with?",
        answer:
          "Archer Advisory works exclusively with law firms, from solo practitioners and boutique litigation practices to multi-partner regional firms. Our deepest experience is with firms operating in practice areas that carry the heaviest compliance obligations: real estate, immigration, family law, M&A, and any practice with significant client trust activity. We do not serve accounting firms, corporations, or non-legal entities, which means our advisors have no competing specialisations and are focused entirely on the regulatory and financial environment specific to legal practice.",
      },
      {
        id: "gs-2",
        question: "How does the onboarding process work?",
        answer:
          "Every engagement begins with a no-obligation discovery call, followed by a structured assessment of your firm's current financial processes, compliance documentation, and technology stack. Within ten business days of the assessment, we deliver a written findings report that identifies gaps, prioritises risk areas, and outlines the specific services we would recommend. Only after you have reviewed and approved the scope do we issue an engagement letter. The typical time from first call to active engagement is three to four weeks.",
      },
      {
        id: "gs-3",
        question: "How quickly can you integrate with our existing practice management system?",
        answer:
          "For firms using Clio, MyCase, Cosmolex, or Rocket Matter, we can typically establish a read/write integration within five business days. QuickBooks Online, Xero, and Sage Intacct integrations are usually live within the same timeframe. More complex environments, particularly those with custom matter management databases or legacy on-premise systems, are scoped individually during the assessment. We do not require you to change your software stack to work with us; we adapt to your environment.",
      },
    ],
  },
  {
    id: "compliance-law-society",
    title: "Compliance & Law Society",
    items: [
      {
        id: "cls-1",
        question: "What AML obligations apply to law firms specifically?",
        answer:
          "In Canada, the anti-money-laundering obligations that bind law firms come from your Law Society, not from FINTRAC. The Supreme Court of Canada's 2015 decision in Canada (Attorney General) v. Federation of Law Societies of Canada struck down the application of the federal reporting and record-keeping regime to legal counsel, and the Law Societies filled that space with their own model rules. In practice this means three obligations your firm must be able to evidence: the Client Identification and Verification Rule, which requires you to identify every client and, where you receive, pay, or transfer funds, to verify that identity with prescribed documents and keep the records; the No-Cash Rule, which caps the cash your firm may accept in respect of a client matter (generally $7,500, with narrow exemptions); and the Trust Accounting Rule, which governs how those funds are recorded and reconciled. Because your firm is outside the federal regime, no one else is filing on your behalf - the compliance burden sits with the firm and is tested at audit. Archer builds the client intake, verification, and record-retention processes that satisfy these rules in your province, and keeps them current as the model rules are amended.",
      },
      {
        id: "cls-2",
        question: "How do you help with conflict checks - isn't that a legal ethics issue, not an accounting one?",
        answer:
          "Conflict checks live at the intersection of ethics and data management, and most firms underinvest in both. We advise on the design and configuration of your conflict identification process - how your practice management system's conflict database is structured, what fields are captured at intake, how adverse parties are matched, and how flagged conflicts are escalated, documented, and resolved. We also advise on the policies that govern those decisions, including waiver procedures and the documentation required by your Law Society. We do not provide legal ethics opinions, but we work alongside your ethics counsel so that the operational infrastructure reflects the legal requirements they have identified.",
      },
      {
        id: "cls-3",
        question: "What does a Law Society financial examination actually involve, and can you help us prepare?",
        answer:
          "A Law Society financial examination - a spot audit in most provinces - focuses on your trust account records: the monthly three-way reconciliation (bank statement × client ledger × trust ledger), the source and disbursement documentation for each matter, and your written procedures for handling client funds. Examiners commonly look for unexplained differences between the bank balance and the sum of client ledger balances, missing or undated disbursement records, fees withdrawn before they are earned, and commingling of operating and trust funds. Archer prepares the complete workpaper package for examinations, including reconciled ledgers, transaction-level documentation, and a written procedures memo, and one of our senior advisors accompanies your finance team during the examination itself.",
      },
      {
        id: "cls-4",
        question: "We discovered a trust account discrepancy. What should we do immediately?",
        answer:
          "Stop all non-urgent trust disbursements from the affected account while you identify the source of the discrepancy. Do not attempt to correct the balance with unexplained journal entries. Document everything - every transaction, every communication, and every step you take - before you make any changes. Law Societies across Canada require prompt written notification when a trust account shortage is discovered, even if it results from a bookkeeping error rather than misappropriation; in most provinces the report is due immediately, and any shortage must be replaced as soon as it comes to light. Call us immediately. This is precisely the kind of urgent matter our 24/7 engagement covers, and we will walk you through the required notifications and the corrective reconciliation in real time.",
      },
    ],
  },
  {
    id: "accounting-reconciliation",
    title: "Accounting & Reconciliation",
    items: [
      {
        id: "ar-1",
        question: "How often should trust accounts be reconciled, and what does a proper reconciliation involve?",
        answer:
          "Every Canadian Law Society requires at minimum a monthly three-way reconciliation, generally within 30 days of the month end: your bank statement balance must be reconciled to your trust ledger balance (the sum of all individual client balances), and both must be reconciled to the individual client matter ledger balances. Firms with high trust volume should reconcile more frequently than the rule requires. A proper reconciliation is not just a top-line balance check - it is a matter-level review that traces every deposit and disbursement to a specific client file, confirms that no client ledger shows a negative balance at any point, and identifies any outstanding items that explain timing differences. Archer performs these reconciliations within your practice management system, not in a separate spreadsheet, so the records are audit-ready in place.",
      },
      {
        id: "ar-2",
        question: "What is the difference between a client ledger and a trust ledger reconciliation?",
        answer:
          "The trust ledger is an aggregate - it shows the total balance of all client funds held in your trust account at the bank. The client ledger (or matter ledger) is a matter-level breakdown showing exactly how much of that aggregate balance belongs to each client or matter. A complete reconciliation requires that (1) the trust ledger balance equals the bank statement balance (adjusted for outstanding items), and (2) the trust ledger balance also equals the sum of all individual client ledger balances. The most common compliance failure we encounter is firms that reconcile the trust ledger to the bank, but never verify that the client ledger balances add up to the same total. That gap is how underfunding goes undetected.",
      },
      {
        id: "ar-3",
        question: "Do you handle legal billing as well as accounting?",
        answer:
          "Yes. Legal billing and financial accounting are inseparable for most firms, and Archer treats them as a single service. We manage the full billing lifecycle: timekeeper rate setting and approval, pre-bill review workflows, client billing through Clio or other legal billing software, collections follow-up on aged receivables, and matter profitability reporting. We also track write-downs and write-offs at the timekeeper and matter level, so your managing partners can see, accurately, where the firm's revenue is being given away. Most accounting firms hand billing back to the legal team; we own it.",
      },
    ],
  },
  {
    id: "working-with-us",
    title: "Working With Us",
    items: [
      {
        id: "wu-1",
        question: "Do we need to change our existing software to work with Archer?",
        answer:
          "No. We integrate with the platforms your firm already uses - Clio, MyCase, Cosmolex, Rocket Matter, Filevine, QuickBooks Online, Xero, Sage Intacct, and NetSuite, among others. If your stack includes a platform we have not integrated with before, we assess it during discovery and will tell you honestly whether integration is feasible and at what cost. We will only recommend a new tool if it directly addresses a gap in your compliance or financial management posture, and we will never recommend software from which we receive a referral fee.",
      },
      {
        id: "wu-2",
        question: "What does a typical engagement cost?",
        answer:
          "Our engagements are scoped individually based on firm size, transaction volume, complexity, and the services selected. Trust accounting and reconciliation for a solo or two-partner firm begins at a fixed monthly retainer in the range of $1,200–$2,500. Full-service engagements for multi-partner firms, including compliance advisory, billing management, and reporting, are priced higher and quoted after the assessment. We do not charge hourly for ongoing advisory; all work is covered by the retainer, including Law Society audit support and urgent compliance calls. A written quote is included in every engagement proposal.",
      },
    ],
  },
];
