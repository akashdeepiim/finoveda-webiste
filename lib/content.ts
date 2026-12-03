import type { LucideIcon } from "lucide-react";
import {
  BadgeIndianRupee,
  Banknote,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  FileCheck2,
  FileKey2,
  Fingerprint,
  Gift,
  Globe2,
  Landmark,
  Network,
  ReceiptIndianRupee,
  ScanSearch,
  UsersRound,
} from "lucide-react";

export type Service = {
  number: string;
  slug: string;
  title: string;
  short: string;
  intro: string;
  icon: LucideIcon;
  stages: string[];
  topics: string[];
  exampleOutputs: string[];
  when: string;
};

export const veritasWorkflows = "Veritas supports bookkeeping, bank reconciliation, month-end close, compliance tracking, audit evidence packs and management reporting.";

export const services: Service[] = [
  {
    number: "01", slug: "entity-setup-structuring", title: "Entity setup & structuring",
    short: "Entity choice, founder records and incorporation preparation.",
    intro: "Decide what the company needs to put in place before it incorporates or raises capital.",
    icon: Building2, stages: ["Formation", "Seed"],
    topics: ["Entity and ownership options", "Founder records, IP assignments and approvals", "Incorporation, tax registrations and DPIIT documentation"],
    exampleOutputs: ["Entity options brief", "Founder records checklist", "Registration and compliance plan"],
    when: "Before incorporation, a founder change, a holding-company decision or a first institutional round.",
  },
  {
    number: "02", slug: "bookkeeping-accounting", title: "Bookkeeping & accounting",
    short: "Ledger records, bank reconciliation and month-end close.",
    intro: "Veritas brings ledger records, reconciliation and month-end close into one workflow.",
    icon: BookOpenCheck, stages: ["Formation", "Seed", "Growth", "Scale"],
    topics: ["Chart of accounts and source records", "Bank reconciliation and outstanding items", "Close steps, review responsibilities and reporting dates"],
    exampleOutputs: ["P&L, balance sheet and cash flow", "Receivables and payables ageing", "Month-end close checklist"],
    when: "From the first transaction, or when an upcoming audit or reporting cycle calls for reconciled books.",
  },
  {
    number: "03", slug: "audit-assurance", title: "Audit preparation",
    short: "Evidence packs, reconciled schedules and auditor queries.",
    intro: "Veritas can assemble audit evidence packs from the books and supporting records for auditor review.",
    icon: FileCheck2, stages: ["Seed", "Growth", "Scale"],
    topics: ["Evidence requirements and missing records", "Reconciliations and supporting schedules", "Coordination with the appointed auditor"],
    exampleOutputs: ["Indexed audit evidence pack", "Supporting financial schedules", "Open audit queries list"],
    when: "Before an auditor begins fieldwork or investors request supporting evidence.",
  },
  {
    number: "04", slug: "internal-audit-risk", title: "Controls & risk review",
    short: "Process walkthroughs, control gaps and remediation planning.",
    intro: "Identify which controls need review as the business grows.",
    icon: Fingerprint, stages: ["Growth", "Scale"],
    topics: ["Purchasing, sales, payroll and expense workflows", "Approval responsibilities and evidence", "Gaps, owners and remediation priorities"],
    exampleOutputs: ["Risk and control matrix", "Prioritised findings list", "Draft approval matrix"],
    when: "When roles multiply, responsibilities overlap or investors raise expectations for controls.",
  },
  {
    number: "05", slug: "direct-tax-transfer-pricing", title: "Direct tax & transfer pricing",
    short: "Tax positions, withholding and documentation to review.",
    intro: "Work out what needs review before a tax decision, filing or response.",
    icon: ReceiptIndianRupee, stages: ["Seed", "Growth", "Scale"],
    topics: ["Corporate tax positions, advance tax and deductions", "Withholding and cross-border payments", "Transfer-pricing documentation and specialist review"],
    exampleOutputs: ["Tax position summary", "Documentation checklist", "Notice and deadline register"],
    when: "Before a material contract, cross-border transaction, assessment or tax notice.",
  },
  {
    number: "06", slug: "gst-indirect-tax", title: "GST & indirect tax",
    short: "Purchase-register matching and GST compliance tracking.",
    intro: "Veritas can compare purchases in the books with an uploaded GSTR-2B and flag differences for review.",
    icon: BadgeIndianRupee, stages: ["Formation", "Seed", "Growth", "Scale"],
    topics: ["Sales and purchase records for reconciliation", "GSTR-2B differences and vendor follow-up", "Responsibility for return review and submissions"],
    exampleOutputs: ["Reconciliation and exceptions report", "Vendor follow-up list", "GST filing status record"],
    when: "Before a first taxable supply, interstate expansion or review of recurring credit differences.",
  },
  {
    number: "07", slug: "payroll-labour", title: "Payroll & labour planning",
    short: "Payroll inputs, review responsibilities and labour obligations.",
    intro: "Agree the payroll process and responsibilities that fit your team and locations.",
    icon: UsersRound, stages: ["Formation", "Seed", "Growth", "Scale"],
    topics: ["Employee records, salary changes and exits", "Payroll review, approvals and payment responsibilities", "Withholding and applicable labour obligations"],
    exampleOutputs: ["Payroll inputs checklist", "Payroll responsibility matrix", "Labour compliance calendar"],
    when: "Before the first payroll run, a handover or hiring in a new location.",
  },
  {
    number: "08", slug: "company-secretarial", title: "Company secretarial planning",
    short: "Governance records, filing calendars and capital events.",
    intro: "Map the records and approvals the company needs for its next governance event.",
    icon: FileKey2, stages: ["Formation", "Seed", "Growth", "Scale"],
    topics: ["Board and shareholder notices, resolutions and minutes", "Recurring filings, statutory registers and director records", "Approvals for allotments, transfers or capital changes"],
    exampleOutputs: ["Governance calendar", "Board and shareholder records checklist", "Capital-event action list"],
    when: "Ahead of recurring governance work or a change in funding, directors or capital.",
  },
  {
    number: "09", slug: "esop", title: "ESOP planning & support",
    short: "Option pools, vesting decisions and records to prepare.",
    intro: "Work through the decisions and approvals involved in setting up or changing an option plan.",
    icon: Gift, stages: ["Seed", "Growth", "Scale"],
    topics: ["Pool size and dilution assumptions", "Vesting, leaver and exercise terms", "Approvals, valuation inputs and responsibilities"],
    exampleOutputs: ["Pool sizing scenarios", "Scheme and approval checklist", "Grant and vesting register template"],
    when: "Before promising equity, changing an option pool or planning employee liquidity.",
  },
  {
    number: "10", slug: "shareholder-deal-support", title: "Shareholder & deal planning",
    short: "Term sheet economics, dilution and closing requirements.",
    intro: "Understand the financial terms and records to prepare before a deal closes.",
    icon: BriefcaseBusiness, stages: ["Seed", "Growth", "Scale"],
    topics: ["Option pools, dilution and exit assumptions", "Commercial terms for legal and financial advisers", "Approvals, dependencies and closing responsibilities"],
    exampleOutputs: ["Term sheet discussion brief", "Illustrative dilution model", "Closing checklist"],
    when: "Around a term sheet, investment, secondary sale, buyback or acquisition.",
  },
  {
    number: "11", slug: "valuations-fema", title: "Valuation & FEMA planning",
    short: "Valuation inputs, cross-border approvals and reporting.",
    intro: "Identify what a cross-border transaction needs from finance and qualified specialists.",
    icon: Globe2, stages: ["Seed", "Growth", "Scale"],
    topics: ["Valuation assumptions and supporting records", "Foreign investment, transfers and reporting steps", "Specialist appointments and cross-border structure questions"],
    exampleOutputs: ["Valuation inputs checklist", "Reporting and approvals plan", "Cross-border questions for specialist review"],
    when: "Before foreign investment, a cross-border transfer, overseas setup or an option valuation.",
  },
  {
    number: "12", slug: "virtual-cfo", title: "Virtual CFO advisory",
    short: "Management reporting, cash, runway and board packs.",
    intro: "Veritas supports management reports for P&L, cash, burn and runway, plus board packs for review.",
    icon: ChartNoAxesCombined, stages: ["Seed", "Growth", "Scale"],
    topics: ["Which metrics and decisions should be in the reporting pack", "Cash assumptions, forecasts and planning priorities", "Board and investor reporting format and cadence"],
    exampleOutputs: ["Management reporting pack", "Cash and runway reports", "Board pack for review"],
    when: "When reporting, cash planning or board decisions need more than a monthly ledger.",
  },
  {
    number: "13", slug: "fundraise-diligence", title: "Fundraise & diligence planning",
    short: "Financial records, evidence gaps and investor requests.",
    intro: "Work out what investors may ask for and which records need attention first.",
    icon: ScanSearch, stages: ["Seed", "Growth", "Scale"],
    topics: ["Review of the financial evidence and ownership records", "Gaps in filings, reconciliations and supporting documents", "Owner assignments for investor information requests"],
    exampleOutputs: ["Diligence evidence checklist", "Document index for review", "Open issues and requests list"],
    when: "Ahead of a planned fundraise or when investors first request supporting records.",
  },
  {
    number: "14", slug: "ipo-listing-readiness", title: "IPO & listing preparation",
    short: "Financial history, governance gaps and readiness planning.",
    intro: "Identify what needs review before a listing adviser sets the work plan.",
    icon: Landmark, stages: ["Growth", "Scale"],
    topics: ["Readiness questions for the intended listing route", "Historical records, capital history and governance gaps", "Dependencies, specialist roles and finance workstreams"],
    exampleOutputs: ["Readiness gap list", "Historical records checklist", "Outline of workstreams and dependencies"],
    when: "When you begin exploring a listing and can still address gaps in historical records.",
  },
  {
    number: "15", slug: "grants-incentives", title: "Grants & incentives review",
    short: "Eligibility questions and records to prepare for applications.",
    intro: "Assess which opportunities merit a closer look based on your company’s facts.",
    icon: Banknote, stages: ["Formation", "Seed", "Growth"],
    topics: ["Eligibility criteria for relevant schemes", "Financial evidence and application requirements", "Reporting or utilisation obligations if funding is awarded"],
    exampleOutputs: ["Eligibility questions list", "Application records checklist", "Reporting obligations summary"],
    when: "Before a scheme deadline or when eligibility depends on a registration.",
  },
  {
    number: "16", slug: "registrations-allied", title: "Registration planning",
    short: "Applicable registrations, supporting records and renewals.",
    intro: "Clarify what registrations and renewals may apply to your operations.",
    icon: Network, stages: ["Formation", "Seed", "Growth", "Scale"],
    topics: ["Registrations to consider for tax, trade and employment", "Evidence and responsibilities for each application", "Renewal and follow-up dates to track"],
    exampleOutputs: ["Registration checklist", "Document index", "Renewal calendar"],
    when: "At launch, expansion to a new location, export, tender or customer onboarding.",
  },
];

export const stages = [
  {
    id: "00", eyebrow: "Before launch", title: "Formation", subtitle: "Idea to incorporation",
    copy: "Get entity, ownership, IP and the first operating rails right while every decision is still easy to change.",
    needs: ["Entity & structure", "Founder documents", "Incorporation", "Tax registrations", "DPIIT", "Startup books"],
    accent: "blue",
  },
  {
    id: "01", eyebrow: "First funding", title: "Seed", subtitle: "First institutional cheque",
    copy: "Money arrives with reporting, valuation and governance obligations. Build the evidence before investors ask for it.",
    needs: ["Term sheet support", "Valuation", "FEMA", "First audit", "Monthly compliance", "Investor MIS"],
    accent: "mint",
  },
  {
    id: "02", eyebrow: "Growing operations", title: "Growth", subtitle: "Series A and beyond",
    copy: "Headcount, states, entities and vendors multiply. Move from ‘is it filed?’ to ‘can we prove the number?’",
    needs: ["CFO advisory", "Board pack", "Internal controls", "ESOP planning", "Transfer pricing", "Multi-state GST"],
    accent: "amber",
  },
  {
    id: "03", eyebrow: "Major transactions", title: "Scale", subtitle: "Liquidity, listing and exit",
    copy: "Turn years of operating history into an asset for consolidation, secondaries, acquisition or public markets.",
    needs: ["Consolidation", "Due diligence", "IPO readiness", "Restated financials", "Secondaries", "Exit tax"],
    accent: "coral",
  },
];

export const nav = [
  { href: "/services", label: "What we do" },
  { href: "/startup-journey", label: "Startup journey" },
  { href: "/resources", label: "Field notes" },
  { href: "/about", label: "Why Finoveda" },
  { href: "/contact", label: "Talk to us" },
];
