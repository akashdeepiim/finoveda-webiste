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
  promise: string;
  icon: LucideIcon;
  stages: string[];
  work: string[];
  deliverables: string[];
  when: string;
};

export const services: Service[] = [
  {
    number: "01", slug: "entity-setup-structuring", title: "Entity setup & structuring",
    short: "Incorporation, holding structure, founder documentation and DPIIT recognition.",
    promise: "Make the decisions that are cheap now—and expensive in year three—with the next round already in mind.",
    icon: Building2, stages: ["Formation", "Seed"],
    work: ["Choose the right entity against fundraising, ESOP and foreign-investment plans", "Design share classes, founder rights, IP ownership and an investor-ready constitution", "Run incorporation, first-board actions, tax registrations and DPIIT recognition"],
    deliverables: ["Certificate, MOA, AOA, PAN and TAN", "Founder agreement and IP assignments", "First-year compliance calendar"],
    when: "Before incorporation, a founder change, a holding-company decision or the first institutional cheque.",
  },
  {
    number: "02", slug: "bookkeeping-accounting", title: "Bookkeeping & accounting",
    short: "Investor-grade books, structured close, revenue recognition and reconciliations.",
    promise: "Books an investor’s finance team can read without a phone call.",
    icon: BookOpenCheck, stages: ["Formation", "Seed", "Growth", "Scale"],
    work: ["Build a chart of accounts around the metrics your board already uses", "Run bank, GST, TDS, payroll and inter-company reconciliations", "Own revenue cut-off, accruals, prepayments, fixed assets and the month-end checklist"],
    deliverables: ["P&L, balance sheet and cash flow", "Debtor and creditor ageing", "Signed close checklist with owners"],
    when: "From the first transaction—and especially before the first audit or investor MIS request.",
  },
  {
    number: "03", slug: "audit-assurance", title: "Audit & assurance",
    short: "Statutory audit, tax audit, limited reviews and useful management letters.",
    promise: "An audit that answers the questions an investor will ask next.",
    icon: FileCheck2, stages: ["Seed", "Growth", "Scale"],
    work: ["Plan risk, materiality and evidence well before year end", "Test startup-critical areas: revenue, runway, related parties, options and convertibles", "Reconcile audited figures to GST and TDS before sign-off"],
    deliverables: ["Signed audit report and financial statements", "Tax audit report where applicable", "Ranked management letter with fixes"],
    when: "Every financial year for a company, and whenever investors require interim assurance.",
  },
  {
    number: "04", slug: "internal-audit-risk", title: "Internal audit, IFC & risk",
    short: "Process reviews, financial controls, SOPs and fraud investigation.",
    promise: "Find the leak before an investor, tax officer or employee does.",
    icon: Fingerprint, stages: ["Growth", "Scale"],
    work: ["Review procure-to-pay, order-to-cash, payroll, expenses and revenue assurance", "Map risk and controls, then test whether they actually operate", "Design authority matrices, access reviews and practical SOPs"],
    deliverables: ["Risk and control matrix", "Rated findings and remediation tracker", "SOP manual and authority matrix"],
    when: "When roles multiply, one person controls too much, or institutional capital raises the control bar.",
  },
  {
    number: "05", slug: "direct-tax-transfer-pricing", title: "Direct tax & transfer pricing",
    short: "Corporate tax, withholding, 80-IAC, assessments and cross-border pricing.",
    promise: "Positions taken deliberately, documented once, and defended if questioned.",
    icon: ReceiptIndianRupee, stages: ["Seed", "Growth", "Scale"],
    work: ["Model the tax regime, losses, advance tax and startup deductions", "Own TDS, foreign remittances and tax positions on software and global spend", "Prepare transfer-pricing studies and defend assessments"],
    deliverables: ["Tax computation and return", "Standing positions memorandum", "Litigation and notice tracker"],
    when: "Before material contracts, cross-border transactions, a funding round or a tax notice.",
  },
  {
    number: "06", slug: "gst-indirect-tax", title: "GST & indirect tax",
    short: "Registrations, invoice discipline, 2B reconciliation, refunds and notices.",
    promise: "Protect input credit upstream, invoice by invoice—not at filing time.",
    icon: BadgeIndianRupee, stages: ["Formation", "Seed", "Growth", "Scale"],
    work: ["Reconcile outward supplies to books before filing", "Run invoice actions, 2B matching and vendor follow-up every month", "Handle rate, place-of-supply, exports, refunds and departmental matters"],
    deliverables: ["Filed returns and acknowledgements", "Credit-at-risk report", "Vendor scorecard and notice register"],
    when: "Before the first taxable supply, expansion to another state or recurring credit leakage.",
  },
  {
    number: "07", slug: "payroll-labour", title: "Payroll & labour compliance",
    short: "Payroll runs, PF/ESI, employee tax, state registrations and labour calendars.",
    promise: "One process that stays right for employees, tax and labour law at the same time.",
    icon: UsersRound, stages: ["Formation", "Seed", "Growth", "Scale"],
    work: ["Process salaries, incentives, reimbursements and exits on a fixed rhythm", "Manage withholding, PF, ESI, professional tax and location-specific filings", "Keep joiner, leaver, gratuity and contractor documentation audit-ready"],
    deliverables: ["Payroll register, payslips and bank file", "Challans and filing acknowledgements", "Labour register by location"],
    when: "From employee one, and again whenever hiring crosses a state or threshold.",
  },
  {
    number: "08", slug: "company-secretarial", title: "Company secretarial",
    short: "ROC calendar, board governance, statutory registers, demat and capital events.",
    promise: "Governance that keeps pace with the company you are becoming.",
    icon: FileKey2, stages: ["Formation", "Seed", "Growth", "Scale"],
    work: ["Run board and shareholder meetings with proper notices, resolutions and minutes", "Own annual filings, registers, director records and recurring event clocks", "Execute allotments, transfers, buybacks, charges and capital changes"],
    deliverables: ["Minute books and statutory registers", "SRNs, acknowledgements and certificates", "Rolling 12-month governance calendar"],
    when: "Always-on for companies; essential around funding, director and capital events.",
  },
  {
    number: "09", slug: "esop", title: "ESOP design & administration",
    short: "Pool sizing, scheme design, grants, vesting, valuation, tax and cap tables.",
    promise: "Design the promise now so it still works when employees leave, exercise or sell.",
    icon: Gift, stages: ["Seed", "Growth", "Scale"],
    work: ["Size the pool against the hiring plan and model founder dilution", "Draft vesting, leaver, acceleration and exercise mechanics", "Administer grants, valuations, accounting, tax and liquidity events"],
    deliverables: ["Scheme and approval set", "Grant and vesting registers", "Fully diluted cap table and exit waterfall"],
    when: "Before promising equity, creating a round-linked pool or opening employee liquidity.",
  },
  {
    number: "10", slug: "shareholder-deal-support", title: "Shareholder & deal support",
    short: "Term sheet economics, dilution, SHA architecture and closing mechanics.",
    promise: "Founders sign the valuation. We make the rest of the document visible.",
    icon: BriefcaseBusiness, stages: ["Seed", "Growth", "Scale"],
    work: ["Model dilution, preference, anti-dilution, option pools and exit outcomes", "Align commercial intent across the term sheet, agreements and articles", "Run conditions, valuation, approvals, allotment and filings through closing"],
    deliverables: ["Annotated term sheet", "Dilution and exit waterfall", "Live conditions and closing tracker"],
    when: "At a term sheet, primary or secondary transaction, buyback or acquisition.",
  },
  {
    number: "11", slug: "valuations-fema", title: "Valuations, FEMA & cross-border",
    short: "Valuation models, foreign investment reporting, ODI and global structures.",
    promise: "Foreign money moves fast. Keep the model defensible and the filings on clock.",
    icon: Globe2, stages: ["Seed", "Growth", "Scale"],
    work: ["Build defensible DCF and market-comparable models", "Manage foreign-investment issues, transfers and annual reporting", "Plan overseas entities, inbound structures and reverse flips"],
    deliverables: ["Valuation model and coordinated report", "FEMA filing acknowledgements", "Cross-border structure memorandum"],
    when: "Before foreign investment, a cross-border transfer, overseas setup or employee option valuation.",
  },
  {
    number: "12", slug: "virtual-cfo", title: "Virtual CFO",
    short: "MIS, budgets, unit economics, runway, board packs, treasury and decisions.",
    promise: "A finance function with a point of view, before you need a full-time CFO.",
    icon: ChartNoAxesCombined, stages: ["Seed", "Growth", "Scale"],
    work: ["Turn the ledger into written monthly insight and model-specific KPIs", "Run annual planning, 13-week cash flow and scenario decisions", "Prepare board packs, investor updates, covenants and treasury actions"],
    deliverables: ["Monthly management pack", "Live KPI and runway dashboard", "Budget-versus-actual narrative"],
    when: "After a seed round, before a finance leadership hire, or whenever decisions outgrow basic MIS.",
  },
  {
    number: "13", slug: "fundraise-diligence", title: "Fundraise & diligence readiness",
    short: "Data room, financial model, issue clean-up and coordinated responses.",
    promise: "Diligence discovers old problems at the worst moment. Surface them while time is still yours.",
    icon: ScanSearch, stages: ["Seed", "Growth", "Scale"],
    work: ["Score corporate, finance, tax, labour, FEMA, IP and data-protection readiness", "Clean old filings, reconciliations and capital records", "Build the model and run one coordinated query tracker"],
    deliverables: ["Rated readiness report", "Indexed and permissioned data room", "Remediation and query trackers"],
    when: "Ideally one quarter before a process—and immediately after a term sheet if not.",
  },
  {
    number: "14", slug: "ipo-listing-readiness", title: "IPO & listing readiness",
    short: "Restated financials, governance, capital history and offer-document support.",
    promise: "Listing readiness starts two years before filing, not after the bankers arrive.",
    icon: Landmark, stages: ["Growth", "Scale"],
    work: ["Choose the SME or main-board route and sequence the gap plan", "Restate financials, reconcile capital and reconstitute governance", "Run the finance workstream through the offer document and continuous disclosure"],
    deliverables: ["Readiness diagnostic and phased plan", "Restated financial information", "Finance workstream and disclosure calendar"],
    when: "18–24 months before the intended filing, or earlier if historical records need repair.",
  },
  {
    number: "15", slug: "grants-incentives", title: "Grants & incentives",
    short: "Startup recognition, tax benefits, credit support and state or sector schemes.",
    promise: "Track non-dilutive opportunities—and the obligations that arrive with them.",
    icon: Banknote, stages: ["Formation", "Seed", "Growth"],
    work: ["Maintain an eligibility map across startup, MSME, tax and IP benefits", "Build financial annexures and application dossiers", "Track milestones, utilisation, reporting and audits after receipt"],
    deliverables: ["Annual eligibility map", "Application dossiers", "Incentive and utilisation register"],
    when: "Before a scheme window opens, and before eligibility depends on a registration you do not yet hold.",
  },
  {
    number: "16", slug: "registrations-allied", title: "Registrations & allied services",
    short: "Tax, trade, labour and operating registrations kept in one indexed system.",
    promise: "Clear the small blockers before a bank, tender or customer finds them.",
    icon: Network, stages: ["Formation", "Seed", "Growth", "Scale"],
    work: ["Handle GST, IEC, Udyam, Shops & Establishment and employment registrations", "Coordinate certificates, exporter routes and sector approvals", "Reconstruct old books or give a documented second opinion when needed"],
    deliverables: ["Indexed certificate and licence folder", "Renewal calendar", "Filing and status acknowledgements"],
    when: "At launch, expansion to a new location, export, tender or customer onboarding.",
  },
];

export const stages = [
  {
    id: "00", eyebrow: "Month 0–6", title: "Formation", subtitle: "Idea to incorporation",
    copy: "Get entity, ownership, IP and the first operating rails right while every decision is still easy to change.",
    needs: ["Entity & structure", "Founder documents", "Incorporation", "Tax registrations", "DPIIT", "Startup books"],
    accent: "blue",
  },
  {
    id: "01", eyebrow: "Year 1–3", title: "Seed", subtitle: "First institutional cheque",
    copy: "Money arrives with reporting, valuation and governance obligations. Build the evidence before investors ask for it.",
    needs: ["Term sheet support", "Valuation", "FEMA", "First audit", "Monthly compliance", "Investor MIS"],
    accent: "mint",
  },
  {
    id: "02", eyebrow: "Year 3–6", title: "Growth", subtitle: "Series A and beyond",
    copy: "Headcount, states, entities and vendors multiply. Move from ‘is it filed?’ to ‘can we prove the number?’",
    needs: ["Virtual CFO", "Board pack", "Internal controls", "ESOP admin", "Transfer pricing", "Multi-state GST"],
    accent: "amber",
  },
  {
    id: "03", eyebrow: "Year 5+", title: "Scale", subtitle: "Liquidity, listing and exit",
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
