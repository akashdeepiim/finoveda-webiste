export type InsightSection = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  matrix?: { headers: string[]; rows: string[][] };
  callout?: { label: string; text: string };
};

export type Insight = {
  slug: string;
  category: string;
  title: string;
  searchTitle: string;
  description: string;
  answer: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  takeaways: string[];
  sections: InsightSection[];
  sources: { label: string; publisher: string; url: string }[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
};

export const insights: Insight[] = [
  {
    slug: "startup-finance-function-india",
    category: "Operating model",
    title: "The startup finance stack in India: what to build at every stage",
    searchTitle: "Startup Finance Function in India: Formation to Scale",
    description: "A stage-by-stage operating guide to accounting, tax, compliance and CFO capabilities for Indian startups—from incorporation through scale.",
    answer: "A startup finance function should be built in layers. Formation needs a clean entity, ownership record, registrations and books. Seed adds a fixed monthly close, investor reporting and capital-event discipline. Growth adds controls, forecasting and multi-entity or cross-border depth. Scale adds restated financial history, continuous governance and transaction readiness. Build each layer before the event that depends on it.",
    readTime: "11 min",
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    takeaways: [
      "Build for the next twelve months, not the company you were last year.",
      "The monthly close is the shared rail connecting tax, compliance, cash and the board.",
      "Capital events expose old record-keeping gaps; clean ownership evidence continuously.",
      "A larger finance team does not fix fragmented ownership. Name one accountable lead.",
    ],
    sections: [
      {
        eyebrow: "The core idea",
        title: "A stack is a sequence—not a shopping list",
        paragraphs: [
          "Founders are usually shown a catalogue of accounting, tax and compliance services. The useful question is different: what must be true before the next company event? A bank account needs incorporation records. A clean board pack needs reconciled books. A funding round needs both—and a capital history that agrees with statutory filings.",
          "The finance stack therefore grows in dependency order. Records first, then repeatable reporting, then controls and forward planning, then transaction-grade evidence. Skipping a layer does not remove the work; it moves the work into a more expensive moment.",
        ],
        callout: { label: "Finoveda principle", text: "Price and staff for the stage the company is entering. Build the evidence before the event that will test it." },
      },
      {
        eyebrow: "Formation",
        title: "Make the cheap decisions while they are still cheap",
        paragraphs: [
          "At formation, finance is mostly architecture. Entity choice, founder ownership, intellectual-property assignment, share rights and registrations create the rails for hiring, invoicing and fundraising. The objective is not paperwork volume; it is a coherent first record of who owns what, who approved it and how the company will transact.",
          "Books should begin with the first transaction. A founder-funded expense, share subscription, deposit or software contract is already part of the evidence trail. Reconstructing that trail just before an audit or round is slower and less reliable than capturing it once.",
        ],
        bullets: [
          "Entity, constitutional documents and founder arrangements agree",
          "Share subscription, bank receipt and cap table reconcile",
          "PAN, TAN, GST and operating registrations are mapped to actual activity",
          "Chart of accounts separates runway, product, people and fundraising costs",
          "A twelve-month compliance calendar has named owners and evidence links",
        ],
      },
      {
        eyebrow: "Seed",
        title: "Turn transactions into an investor-readable rhythm",
        paragraphs: [
          "Seed capital changes the audience for the numbers. Founders still need speed, while investors need a repeatable view of revenue, burn, runway, hiring and compliance. This is where a fixed monthly close becomes the centre of the stack.",
          "The close should produce one reconciled base that flows into GST, tax, payroll, management reporting and board commentary. Funding instruments, ESOPs and foreign investment need their own approval and reporting trail. If those records live in separate inboxes, the company is already creating its next diligence problem.",
        ],
        matrix: {
          headers: ["Operating rail", "Minimum useful output", "Decision enabled"],
          rows: [
            ["Monthly close", "P&L, balance sheet, cash and reconciliations", "Burn, runway and hiring"],
            ["Capital record", "Fully diluted cap table and approval index", "Dilution and option grants"],
            ["Compliance", "Done, due and at-risk calendar", "Escalation before default"],
            ["Investor reporting", "Metric definitions plus variance commentary", "Board and fundraising narrative"],
          ],
        },
      },
      {
        eyebrow: "Growth",
        title: "Replace heroic memory with controls and forecasts",
        paragraphs: [
          "Growth multiplies states, entities, employees, vendors and approval paths. The finance question changes from ‘was it filed?’ to ‘can we prove the number and predict the next constraint?’ A rolling forecast, working-capital view and authority matrix become operating tools rather than finance accessories.",
          "Controls should follow material risks. Revenue cut-off, vendor onboarding, payroll changes, access rights, related-party transactions and cash movement deserve clear ownership and evidence. The point is not to make a startup behave like a bank; it is to keep scale from turning exceptions into the normal process.",
        ],
        bullets: [
          "Rolling cash forecast tied to hiring and commercial assumptions",
          "Documented revenue recognition and month-end cut-off",
          "Maker-checker controls over payments, payroll and master-data changes",
          "Multi-state GST, transfer-pricing and inter-company reconciliations",
          "Board pack that separates results, forecast movement, risks and decisions",
        ],
      },
      {
        eyebrow: "Scale",
        title: "Make operating history transaction-ready",
        paragraphs: [
          "At scale, years of records become an asset—or a constraint. Acquisition, secondary transactions and public-market preparation require consistent historical financials, a traceable capital record, stronger governance and evidence that controls operate beyond a written policy.",
          "Listing readiness is not an offer-document project. It is a multi-period operating programme covering close quality, audit issues, related parties, segment information, governance, tax positions and the ability to produce reliable disclosures on a tighter timetable.",
        ],
        callout: { label: "Readiness test", text: "Can the company explain a material number, show its source, identify its owner and reproduce it on the next reporting date?" },
      },
    ],
    sources: [
      { label: "Startup India portal and founder resources", publisher: "Startup India", url: "https://www.startupindia.gov.in/" },
      { label: "MCA21 company filings and official records", publisher: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/" },
      { label: "GST common portal", publisher: "Goods and Services Tax Network", url: "https://www.gst.gov.in/" },
    ],
    faqs: [
      { question: "When should a startup hire a finance function?", answer: "Start with basic ownership, books and compliance from formation. Add structured close and management reporting before institutional funding, and add forecasting, controls and specialist depth before complexity makes them urgent." },
      { question: "What is the minimum finance stack for a seed-stage startup?", answer: "A reconciled monthly close, cash and runway view, compliance calendar, investor metric definitions, fully diluted cap table, payroll controls and an indexed record of capital approvals form a practical baseline." },
      { question: "Should tax, bookkeeping and CFO work be separate?", answer: "They require distinct expertise, but they should use one reconciled source of truth and a coordinated calendar. Statutory-audit independence must be assessed separately before scopes are combined." },
    ],
    relatedServices: ["entity-setup-structuring", "bookkeeping-accounting", "virtual-cfo"],
  },
  {
    slug: "virtual-cfo-startups-india",
    category: "CFO office",
    title: "Virtual CFO for startups in India: scope, outputs and the hiring trigger",
    searchTitle: "Virtual CFO Services for Startups in India: A Practical Guide",
    description: "What a virtual CFO should own for an Indian startup, the monthly outputs to expect, and the signals that show when accounting alone is no longer enough.",
    answer: "A virtual CFO converts reliable accounting data into forward decisions without requiring a full-time CFO hire. For a startup, the useful scope normally includes the monthly management pack, cash and runway forecast, budget ownership, unit economics, board reporting, finance controls and transaction readiness. It should sit above bookkeeping—not replace the disciplined books that make its analysis credible.",
    readTime: "10 min",
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    takeaways: [
      "A virtual CFO owns decisions and forward visibility; bookkeeping owns the record.",
      "The engagement should produce named outputs on a fixed cadence, not open-ended advice.",
      "Hire before a board, round or cash constraint turns missing visibility into urgency.",
      "The first test is whether the forecast reconciles to the closed books every month.",
    ],
    sections: [
      {
        eyebrow: "Definition",
        title: "Not a senior accountant on video calls",
        paragraphs: [
          "A virtual CFO is an outsourced finance leadership layer. The role begins where transaction processing ends: deciding which metrics matter, explaining variance, modelling choices, protecting liquidity and turning financial information into a short list of management actions.",
          "The distinction matters because a dashboard cannot compensate for unreliable books. A useful CFO layer is built on reconciled bank, revenue, payroll, tax and working-capital records. If the base is late or inconsistent, the first CFO task is to repair the operating close—not decorate the output.",
        ],
        callout: { label: "A simple test", text: "Accounting explains what happened. A CFO view explains why it happened, what changes next and which decision cannot wait." },
      },
      {
        eyebrow: "Monthly product",
        title: "What should land on the founder’s desk",
        paragraphs: [
          "The monthly pack should be concise enough to use and complete enough to trust. It needs a stable set of definitions so revenue, gross margin, burn and runway do not change meaning between the operating review, board pack and fundraising model.",
          "Every page should lead to a decision, an owner or an explicit ‘no action’. A twenty-tab spreadsheet without commentary is analysis inventory, not finance leadership.",
        ],
        matrix: {
          headers: ["Output", "Question answered", "Typical owner"],
          rows: [
            ["Close pack", "What happened and is the base reconciled?", "Controller / accounting lead"],
            ["Cash forecast", "When does liquidity tighten under each scenario?", "CFO lead"],
            ["Variance bridge", "Which assumptions moved and why?", "CFO + business owner"],
            ["Unit economics", "Where does growth create or consume value?", "CFO + revenue/product"],
            ["Decision register", "What must management approve or change?", "Founder / leadership team"],
          ],
        },
      },
      {
        eyebrow: "Hiring signal",
        title: "Bring the role in before the calendar forces it",
        paragraphs: [
          "There is no single revenue threshold for hiring a virtual CFO. Complexity and decision risk are better signals. A pre-revenue company raising institutional capital may need a financial model and diligence room before a profitable bootstrapped company needs formal board reporting.",
          "The most reliable trigger is repeated management friction: the founder cannot answer runway confidently, reporting takes too long, each investor request starts from zero, or tax and compliance decisions are made without their cash and accounting consequences visible.",
        ],
        bullets: [
          "An institutional round or debt process is expected within twelve months",
          "Hiring and commercial commitments depend on a cash scenario rather than the bank balance",
          "Revenue, margin or customer metrics differ across teams",
          "The board pack is rebuilt manually every period",
          "Multiple entities, states, currencies or related parties have appeared",
          "A finance manager needs leadership and review rather than more transaction capacity",
        ],
      },
      {
        eyebrow: "Scope boundary",
        title: "What the virtual CFO should—and should not—own",
        paragraphs: [
          "The CFO lead should own the finance calendar, reporting definitions, forecast, risk escalation and the integration of specialist work. Bookkeepers, tax professionals, company secretaries, valuers and auditors still perform work that needs their own technical scope.",
          "Statutory-audit independence needs explicit assessment. A company should not assume that the same provider can lawfully combine audit with bookkeeping, internal audit or outsourced financial management. Define the boundary before appointment and keep the operating handoff clean.",
        ],
      },
      {
        eyebrow: "First 30 days",
        title: "Diagnose, stabilise, then make the forecast believable",
        paragraphs: [
          "Week one maps access, records, deadlines and decision-makers. Week two reconciles the current financial base and agrees metric definitions. Week three builds the reporting and cash cadence. Week four completes the first management review and publishes a ninety-day priority register.",
          "A good transition reduces recurring founder involvement. The founder should provide context and make decisions; the finance team should carry the calendar, evidence and follow-through.",
        ],
        callout: { label: "Expected outcome", text: "One close date, one forecast, one board-ready set of definitions and one visible register of finance decisions." },
      },
    ],
    sources: [
      { label: "MCA21 official company information and filing system", publisher: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/" },
      { label: "GST common portal", publisher: "Goods and Services Tax Network", url: "https://www.gst.gov.in/" },
      { label: "Master Direction – Foreign Investment in India", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx/www.mastercirculars.rbi.org.in/Scripts/NotificationUser.aspx?Id=11200" },
    ],
    faqs: [
      { question: "What is the difference between a virtual CFO and an accountant?", answer: "An accountant maintains and closes the financial record. A virtual CFO uses that record to own forecasts, management reporting, cash decisions, board communication and finance priorities. Both layers are necessary and should reconcile to the same base." },
      { question: "When does a startup need a virtual CFO?", answer: "Common triggers are institutional fundraising, formal board reporting, a material hiring plan, multi-entity or cross-border complexity, unreliable runway visibility, or a finance team that needs senior review and direction." },
      { question: "What should be included in a virtual CFO engagement?", answer: "The written scope should name the monthly close dependency, management pack, cash forecast, budget cadence, KPI definitions, decision meetings, board or investor support, control responsibilities and specialist coordination." },
      { question: "Does a virtual CFO replace a full-time CFO?", answer: "It can provide the leadership layer before a full-time executive is justified. As transaction volume, team size, financing complexity and daily decision load increase, the company may eventually need an in-house CFO supported by the same operating rails." },
    ],
    relatedServices: ["virtual-cfo", "bookkeeping-accounting", "fundraise-diligence"],
  },
  {
    slug: "investor-due-diligence-checklist-india",
    category: "Fundraise readiness",
    title: "Investor due diligence for Indian startups: the finance-room checklist",
    searchTitle: "Investor Due Diligence Checklist for Indian Startups",
    description: "A practical investor due diligence checklist for Indian startups covering financials, tax, GST, cap table, FEMA, payroll and data-room control.",
    answer: "Investor due diligence is a consistency test across the company’s records. Prepare one indexed data room in which audited and management financials reconcile, revenue ties to contracts and GST, the cap table ties to bank receipts and statutory filings, payroll ties to employee records, and every open issue has an owner and remediation date. The goal is not a full folder; it is a defensible chain of evidence.",
    readTime: "12 min",
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    takeaways: [
      "Diligence finds contradictions faster than missing files. Reconcile before uploading.",
      "One controlled index is safer than sending links from individual inboxes.",
      "Record open issues with owners and dates; do not hide known gaps inside folders.",
      "Start one quarter before a process whenever possible—not after the term sheet.",
    ],
    sections: [
      {
        eyebrow: "What investors test",
        title: "The same company, seen through seven records",
        paragraphs: [
          "A diligence team does not evaluate the financial statements in isolation. It compares them with tax returns, GST data, bank statements, payroll, customer contracts, statutory records and the fundraising narrative. A number that is reasonable on one page can still become a finding when it changes definition elsewhere.",
          "The preparation job is therefore reconciliation plus explanation. Each material balance, capital event and business metric needs a source, a definition, an owner and a short account of unusual movement.",
        ],
        callout: { label: "The diligence equation", text: "Claim → source document → accounting treatment → statutory record → management explanation." },
      },
      {
        eyebrow: "Core index",
        title: "Build the room around questions, not departments",
        paragraphs: [
          "A useful data room mirrors how a reviewer works. Start with the corporate and capital foundation, then financial performance, revenue, tax, people, contracts, technology or IP and known matters. Use a numbered index and a single request tracker so every response has one current location.",
          "Permissions should follow sensitivity. Payroll, personal data, customer terms and board material should not inherit access merely because someone received the root folder link.",
        ],
        bullets: [
          "Corporate: incorporation, constitutional documents, registers, minutes and material approvals",
          "Capital: issue documents, bank receipts, valuation support, statutory filings and fully diluted cap table",
          "Finance: audited statements, monthly accounts, ledgers, reconciliations, ageing and cash forecast",
          "Revenue: contracts, invoices, recognition policy, collections and metric definitions",
          "Tax and regulatory: returns, assessments, notices, positions, GST reconciliations and FEMA records",
          "People: employee and contractor registers, payroll, options, benefits and disputes",
          "Material matters: related parties, litigation, debt, guarantees, security, IP and data obligations",
        ],
      },
      {
        eyebrow: "Reconciliation map",
        title: "Find the mismatch before the reviewer does",
        paragraphs: [
          "Most avoidable findings sit at the joins. The pitch deck reports one revenue number, GST returns another and the ledger uses a third cut-off. The cap table includes an allotment that the statutory record or bank trail does not fully support. Employee costs exclude contractors used to calculate headcount economics.",
          "Run a formal cross-record check and document the reason for genuine differences. A timing difference with a clear bridge is different from an unexplained contradiction.",
        ],
        matrix: {
          headers: ["Compare", "Common break", "Evidence of control"],
          rows: [
            ["P&L ↔ GST", "Timing, exports, credit notes, unbilled revenue", "Monthly reconciliation with explanations"],
            ["Cap table ↔ MCA ↔ bank", "Missing event, date or instrument detail", "Event-wise capital roll-forward"],
            ["Payroll ↔ ledger ↔ HR", "Joiners, exits, contractors or option costs", "Signed payroll change register"],
            ["Board metrics ↔ books", "Definitions or manual adjustments drift", "Metric dictionary and source mapping"],
            ["Foreign investment ↔ FEMA", "Valuation, reporting or instrument trail", "Transaction-indexed reporting file"],
          ],
        },
      },
      {
        eyebrow: "Response room",
        title: "Control the process after access opens",
        paragraphs: [
          "Every request should have an owner, due date, source link, response status and reviewer. Answers that change a prior response should say so explicitly. Uploading a new version under a slightly different filename creates avoidable uncertainty about which record is authoritative.",
          "Keep a findings register separate from the request tracker. Classify each issue by financial exposure, transaction impact, remediation path and the disclosure or indemnity it may require. That turns diligence from an inbox exercise into a managed decision process.",
        ],
        bullets: [
          "Freeze naming and version conventions before the first external upload",
          "Review every narrative response against the underlying document",
          "Escalate questions that touch valuation, tax position, compliance or transaction terms",
          "Record verbal clarifications in the written tracker",
          "Close the room with an archive and a post-transaction remediation list",
        ],
      },
      {
        eyebrow: "Readiness window",
        title: "Use 30, 60 and 90 days differently",
        paragraphs: [
          "Ninety days out, map gaps and complete slow historical reconstruction. Sixty days out, reconcile the main records and assemble the controlled room. Thirty days out, rehearse likely questions, close high-impact gaps and agree who can approve responses during the live process.",
          "If a term sheet arrives before preparation, triage. Protect the cap table, revenue bridge, tax and regulatory exposures, current cash, material contracts and any issue that could change valuation or closing conditions.",
        ],
      },
    ],
    sources: [
      { label: "Financial due diligence checklist", publisher: "Startup India", url: "https://www.startupindia.gov.in/content/dam/invest-india/Templates/public/Tools_templates/internal_templates/Lets_Venture/FDD_Checklist.pdf" },
      { label: "MCA21 company filings and official records", publisher: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/" },
      { label: "FORM GSTR-2B advisory", publisher: "GST Portal", url: "https://tutorial.gst.gov.in/offlineutilities/returns/GSTR2B/GSTR-2B_Advisory.pdf" },
      { label: "Master Direction – Foreign Investment in India", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx/www.mastercirculars.rbi.org.in/Scripts/NotificationUser.aspx?Id=11200" },
    ],
    faqs: [
      { question: "What financial documents do startup investors usually request?", answer: "Typical requests cover audited and management financials, ledgers and reconciliations, bank statements, revenue support, ageing, forecasts, tax and GST records, payroll, cap table support, funding documents and material liabilities. The exact list depends on the transaction." },
      { question: "When should a startup prepare for due diligence?", answer: "Begin a structured readiness review roughly one quarter before a planned process when possible. Capital records, old filings and revenue reconciliations often take longer to repair than the live diligence timetable allows." },
      { question: "What is the biggest avoidable diligence problem?", answer: "Unexplained inconsistency across records. A missing document can be requested; conflicting revenue, ownership or compliance records create a wider question about the reliability of the finance function." },
      { question: "How should a startup organise its data room?", answer: "Use a numbered master index, controlled permissions, stable file names, a single current version of each document and one request tracker with owners, dates, links and response status." },
    ],
    relatedServices: ["fundraise-diligence", "shareholder-deal-support", "valuations-fema"],
  },
  {
    slug: "startup-month-end-close-checklist",
    category: "Accounting operations",
    title: "The startup month-end close: a seven-working-day operating playbook",
    searchTitle: "Startup Month-End Close Checklist for Reliable Books",
    description: "A practical startup month-end close checklist connecting bookkeeping, GST, payroll, cash, runway and management reporting in seven working days.",
    answer: "A useful startup month-end close turns the prior month into a decision-ready financial picture within a fixed working-day cadence. Close cash and transaction completeness first; reconcile revenue, receivables, payables, payroll, GST and tax next; post cut-off and accounting adjustments; then publish financial statements, runway, variances, risks and decisions from the same locked base.",
    readTime: "9 min",
    publishedAt: "2026-09-17",
    updatedAt: "2026-09-17",
    takeaways: [
      "Close quality is measured by both speed and the evidence behind the number.",
      "One locked ledger base should feed tax, compliance, MIS and board reporting.",
      "Founder commentary belongs after reconciliation, not instead of it.",
      "Track recurring blockers until the process—not the heroics—removes them.",
    ],
    sections: [
      {
        eyebrow: "Purpose",
        title: "A close is a management product",
        paragraphs: [
          "Bookkeeping records transactions. A close decides that the period is complete enough to rely on, reconciles material balances and translates the result into management action. For a startup, the product is not only a P&L; it is also current cash, burn, runway, collections, obligations and a short explanation of movement.",
          "The close calendar should state inputs, owners, cut-offs, review steps and outputs. When those details live in a person’s memory, every absence or late input resets the process.",
        ],
        callout: { label: "Definition of done", text: "The books reconcile, material estimates are documented, the reporting pack uses the locked ledger and every open item has an owner." },
      },
      {
        eyebrow: "Days 1–2",
        title: "Prove completeness before analysing performance",
        paragraphs: [
          "Start with source completeness: bank feeds or statements, sales and purchase registers, expense claims, payroll changes, loan or investment activity and material contracts that began or changed during the month. Record what is missing rather than silently carrying an assumption.",
          "Reconcile every bank and payment account. Confirm that receipts and payments are posted once, unidentified entries are assigned, and transfers do not inflate cash movement. Then close the transaction subledgers that the rest of the process depends on.",
        ],
        bullets: [
          "Bank, card, payment-gateway and petty-cash reconciliation",
          "Sales register completeness and invoice sequence review",
          "Purchase register and employee-expense cut-off",
          "Payroll change register, bank file and ledger tie-out",
          "New funding, debt, fixed assets and related-party activity captured",
        ],
      },
      {
        eyebrow: "Days 3–4",
        title: "Reconcile the operating joins",
        paragraphs: [
          "This is where the close becomes one finance system. Reconcile receivables to invoices and collections, payables to bills and payments, payroll to the employee register, and GST records to the books. Review customer credits, vendor advances, unbilled items and old reconciling differences rather than rolling them indefinitely.",
          "The purpose is not only filing accuracy. These joins reveal collection risk, missed input credit, duplicate cost, incorrect customer economics and cash commitments that are invisible in a headline P&L.",
        ],
        matrix: {
          headers: ["Reconciliation", "Management signal", "Escalate when"],
          rows: [
            ["Receivables", "Collection cycle and customer concentration", "Old or disputed balances grow"],
            ["Payables", "Near-term cash commitments", "Unrecorded or overdue obligations appear"],
            ["GST / 2B", "Credit integrity and vendor discipline", "Material invoices remain unmatched"],
            ["Payroll", "People cost and headcount movement", "Register, bank and books differ"],
            ["Deferred / accrued items", "True period performance", "Estimates lack a documented basis"],
          ],
        },
      },
      {
        eyebrow: "Days 5–6",
        title: "Apply cut-off, judgement and review",
        paragraphs: [
          "Post accruals, prepayments, depreciation, foreign-currency movement, revenue cut-off and other period adjustments using a written basis. Review unusual entries, manual journals, negative balances, old advances and material movement against both the prior month and the operating plan.",
          "A reviewer should be able to trace each material adjustment to support and see who prepared and approved it. The same rule applies to startup-specific items such as convertible instruments, option costs, fundraising expenses and inter-company balances.",
        ],
        bullets: [
          "Material movement bridge against prior month and budget",
          "Manual-journal review with support and approval",
          "Balance-sheet schedule review, not P&L-only analysis",
          "Tax and compliance positions identified for specialist review",
          "Open-item register updated with age, value and owner",
        ],
      },
      {
        eyebrow: "Day 7",
        title: "Publish decisions, not a spreadsheet attachment",
        paragraphs: [
          "The management pack should lead with the few signals that change action: cash, runway, revenue quality, margin, burn, collections, major variance, compliance risk and decisions required. Definitions should remain stable and reconcile to the financial statements.",
          "Close the meeting with a decision register. Record what was approved, who owns the action and when it will be revisited. Then run a short close retrospective: which input was late, which reconciliation repeated and which manual step should be removed before next month.",
        ],
        callout: { label: "Founder view", text: "What changed? Why? What happens to cash? What needs a decision now?" },
      },
    ],
    sources: [
      { label: "FORM GSTR-2B advisory", publisher: "GST Portal", url: "https://tutorial.gst.gov.in/offlineutilities/returns/GSTR2B/GSTR-2B_Advisory.pdf" },
      { label: "GST common portal", publisher: "Goods and Services Tax Network", url: "https://www.gst.gov.in/" },
      { label: "MCA21 company filings and official records", publisher: "Ministry of Corporate Affairs", url: "https://www.mca.gov.in/" },
    ],
    faqs: [
      { question: "How long should a startup month-end close take?", answer: "The appropriate timetable depends on transaction complexity and input quality. A seven-working-day target is a useful operating benchmark for a structured startup finance function, provided reconciliations and review are not sacrificed for speed." },
      { question: "What should be included in a startup monthly MIS?", answer: "Include reconciled financial statements, cash and runway, revenue and margin movement, receivables and payables, burn versus plan, selected operating metrics, compliance risks, material open items and decisions required." },
      { question: "What usually delays the monthly close?", answer: "Common blockers are missing source documents, unclear revenue cut-off, unreconciled payment accounts, late payroll changes, GST mismatches, unsupported manual entries and reporting metrics built outside the ledger." },
      { question: "Can bookkeeping and management reporting use different numbers?", answer: "They can present different views or definitions, but every adjustment should be documented and reconcilable to the closed books. Uncontrolled parallel numbers reduce confidence and create diligence risk." },
    ],
    relatedServices: ["bookkeeping-accounting", "gst-indirect-tax", "virtual-cfo"],
  },
];
