/**
 * All editable content in one place. Sources: fineshift-website-brief.md (Part A and B).
 * Rules from the brief:
 *  - A number stays `approved: false` until its source is checked and Amit approves it. It shows a [Verify] tag.
 *  - Copy marked DRAFT in the brief is for review before launch.
 *  - No client, partner logo, testimonial, competitor name or price figure goes here without approval.
 */

export const company = {
  name: 'Fineshift Software',
  legalName: 'Fineshift Software Private Limited',
  founded: 2022,
  city: 'Pune',
  country: 'India',
  founder: 'Amit Sindhikumte',
  // Leave a value empty until Amit confirms it. The page then shows a bracketed placeholder.
  phone: '', // e.g. '+91 00000 00000'
  whatsapp: '', // WhatsApp Business number, with country code
  email: '',
  registeredOffice: '',
  cin: '',
  grievanceContact: '',
  lastUpdated: '2026-12-23',
};

/** Where the two forms send leads. Empty until the endpoint and fallback address are confirmed. */
export const leadEndpoint = '';

const digits = (value: string) => value.replace(/\D/g, '');
export const callLink = company.phone ? `tel:+${digits(company.phone)}` : '/contact/';
export const whatsappLink = company.whatsapp ? `https://wa.me/${digits(company.whatsapp)}` : '/contact/';

export interface Fact {
  value: string;
  label: string;
  source: string;
  approved: boolean;
}

/** Fineshift analysis of published annual accounts, FY17 to FY26. Each one needs approval before launch. */
export const facts = {
  stockDays: { value: '92 days', label: 'of stock at the middle company that builds to order', source: 'Fineshift analysis of published annual accounts, FY17–FY26', approved: false },
  dueDays: { value: '107 days', label: 'of customer dues at the same company', source: 'Fineshift analysis of published annual accounts, FY17–FY26', approved: false },
  workingCapital: { value: '133 days', label: 'of sales stuck in working capital, at the middle company', source: 'Fineshift analysis of published annual accounts, FY17–FY26', approved: false },
  profitToCash: { value: '31%', label: 'of operating profit became cash from operations, FY24 to FY26', source: 'Fineshift analysis of published annual accounts, FY17–FY26', approved: false },
  inspectionCalls: { value: '40 of 75', label: 'results calls raised customer approval, inspection or testing', source: 'Fineshift keyword count from summaries of calls held July to November 2026', approved: false },
} satisfies Record<string, Fact>;

/** Lines that light up while scrolling. The last one is shown in lime. */
export const story = [
  'The orders are there.',
  'The dispatch moved to next quarter.',
  'The inspection was late. The invoice waited.',
  'Your ERP recorded it all.',
  'Nobody chased it. Now our helpers do.',
];

/** The eight desks on the order line. `line` and `fill` are SVG paths. */
export const desks = [
  {
    name: 'Order',
    stuck: 'Terms, credit or the date are not checked at booking.',
    help: 'Logs the order clean and checks all three.',
    line: 'M26 8h34l12 12v52H26zM60 8v12h12M36 30h26M36 40h22M36 50h14M64 59l5 5 8-10',
    fill: 'M70 46a13 13 0 1 0 .1 0z',
  },
  {
    name: 'Design',
    stuck: 'The drawing is waiting for an approval.',
    help: 'Chases the approval until it is released.',
    line: 'M10 12h76v56H10zM30 30h36v24H30zM38 30v-8M48 30v-8M58 30v-8M30 62h36M30 59v6M66 59v6',
    fill: 'M30 30h36v24H30z',
  },
  {
    name: 'Buy',
    stuck: 'One long-lead item is late, so the job waits.',
    help: 'Follows long-lead items and warns early.',
    line: 'M14 44h32v27H14zM25 44v9h10v-9M50 44h32v27H50zM61 44v9h10v-9M32 17h32v27H32zM43 17v9h10v-9',
    fill: 'M32 17h32v27H32z',
  },
  {
    name: 'Make',
    stuck: 'Nobody can see the stage and age of every job.',
    help: 'Shows each job, its stage and its age.',
    line: 'M18 34h60v37H18zM48 4v8M48 12a5 5 0 1 1-5 5M38 28l10-6 10 6M28 42h10v21H28zM43 42h10v21H43zM58 42h10v21H58z',
    fill: 'M28 42h10v21H28zM43 42h10v21H43zM58 42h10v21H58z',
  },
  {
    name: 'Test',
    stuck: "The customer's inspection is not booked in time.",
    help: 'Asks for the inspection date well ahead.',
    line: 'M12 34h46v36H12zM22 34V20M35 34V20M48 34V20M18 20h8M31 20h8M44 20h8M68 34a15 15 0 1 0 .1 0zM79 60l11 12M61 49l5 6 9-11',
    fill: 'M68 34a15 15 0 1 0 .1 0z',
  },
  {
    name: 'Dispatch',
    stuck: 'The goods are ready, but a paper is missing.',
    help: 'Checks the papers before the goods are ready.',
    line: 'M6 60V26h52v34M58 36h17l13 13v13h-9M65 62H32M17 62H6v-4M24 55a7.5 7.5 0 1 0 .1 0zM72 55a7.5 7.5 0 1 0 .1 0zM16 34h32v18H16z',
    fill: 'M16 34h32v18H16z',
  },
  {
    name: 'Bill',
    stuck: 'The goods have left. The invoice has not.',
    help: 'Flags every dispatch that has no invoice.',
    line: 'M27 6h42v66l-7-6-7 6-7-6-7 6-7-6-7 6-7-6zM37 18h22M37 28h22M37 40h22v14H37z',
    fill: 'M37 40h22v14H37z',
  },
  {
    name: 'Collect',
    stuck: 'Nobody is sure which customer to call today.',
    help: 'Lists whom to call and matches the payments.',
    line: 'M48 10a30 30 0 1 0 .1 0zM37 26h23M37 34h23M43 26c15 0 15 16 0 16h-6l17 14',
    fill: 'M48 10a30 30 0 1 0 .1 0z',
  },
];

/** Invented orders for the illustration. `at` is the desk (1 to 8) where the order is now. */
export const orders = [
  { id: 'Order 2217', at: 5, stuck: true, note: 'Inspection not booked', days: 6 },
  { id: 'Order 2198', at: 2, stuck: true, note: 'Drawing waiting nine days', days: 9 },
  { id: 'Order 2164', at: 7, stuck: true, note: 'Goods left, no invoice', days: 3 },
  { id: 'Order 2171', at: 4, stuck: false, note: 'On time', days: 0 },
  { id: 'Order 2150', at: 8, stuck: false, note: 'Payment due Friday', days: 0 },
];

/** The thirteen use cases, grouped as the brief's page plan does (B5). Names only at launch. */
export const useCases = {
  See: ['Order book in one view', 'Cash position and 13-week forecast', 'Stock that is not moving'],
  Chase: [
    'Blocker list and chasers',
    'Inspection follow-up',
    'Bill-on-dispatch check',
    'Collections worklist',
    'Payment matching',
    'Disputes and deductions',
    'Retention and guarantees',
  ],
  Tell: ['Slip warning', 'Customer credit watch', 'Quarter-at-risk view for the MD'],
};

export const steps = [
  {
    name: 'Cash X-ray',
    time: 'Free, before the first call',
    text: 'One page: days stuck, your own good years, your peers, the gap in ₹\u00a0Cr.',
    detail: 'Built only from numbers your company has already published.',
  },
  {
    name: 'Diagnosis',
    time: '4 weeks, a fixed fee',
    text: 'Where the days sit and which are fixable. Read out to the CFO and the MD, with a signed baseline.',
    detail: 'The fee is adjusted against the build.',
  },
  {
    name: 'Build',
    time: '12 weeks',
    text: 'Every order on one screen, helpers chasing, a daily brief for each role, a written definition of done.',
    detail: 'Built inside your network, read-only first.',
  },
  {
    name: 'Run',
    time: 'Every month',
    text: 'We keep it running and report days and cash to you, every month.',
    detail: 'Then the next department, on the same data.',
  },
];

/** The six lines the customer signs before a build starts (A7). Draft: Amit and the delivery lead confirm wording. */
export const definitionOfDone = [
  'Data from the named sources refreshes every day.',
  'The named helpers are in use by the named users.',
  'A daily brief reaches the named roles.',
  'Days at each stage are measured again at go-live.',
  "The customer's IT has signed off security.",
  'A runbook is handed to the run desk.',
];

/** What the self-check on "Who it is for" asks (B5). Public words only. */
export const selfCheck = [
  'You build to a customer’s order or drawing.',
  'More than 100 days of sales are tied up in stock and unpaid bills.',
  'You are growing fast.',
  'You are adding capacity.',
  'Your days are worse than in your own better years.',
];

export const alwaysRules = [
  'Run inside your network or your own cloud account',
  'Use read-only access, with the least permissions needed',
  'Read SAP only through routes SAP approves, or your own exports',
  'Confirm the data route in writing before a contract',
  'Keep a log of every helper action',
  'Sign a data processing agreement under the DPDP Act',
];

export const neverRules = [
  'Copy your data to our laptops or our own cloud',
  'Let your data train a model',
  'Use unpublished SAP interfaces',
  'Let a helper post, pay or send anything without a person’s approval',
  'Carry one customer’s data into another customer’s project',
];

export const faqs = {
  orderToCash: [
    {
      q: 'We have SAP. Does it not do this?',
      a: 'SAP records what happened. It does not chase across departments, mail and Excel. We sit on top of it and read first.',
    },
    {
      q: 'Customers decide when to pay. Nothing can be done.',
      a: 'About half the days sit before the invoice: stock, inspection and papers. Makers of the same product differ two to three times in days stuck.',
    },
    {
      q: 'We already have dashboards.',
      a: 'A dashboard shows. Our helpers chase, warn and tell each person what to do today.',
    },
    {
      q: 'Is our data safe?',
      a: 'It runs inside your walls or your own cloud. Read-only first. Anything written back is approved by your people.',
    },
    {
      q: 'Can we start with a free pilot?',
      a: 'The Cash X-ray is free. The diagnosis is the pilot: four weeks, a fixed fee, adjusted against the build.',
    },
    {
      q: 'Show us a manufacturing reference.',
      a: 'Our first AI project, on a manufacturer’s finance operations on SAP, is in delivery. That is why we start small, on your own data.',
    },
  ],
  howWeStart: [
    {
      q: 'What do we give you at the Cash X-ray stage?',
      a: 'Nothing beyond what is public. We start from your company’s own published numbers.',
    },
    {
      q: 'What if our numbers are not published?',
      a: 'Then we offer a 20-minute call instead of an X-ray. We do not make a page from numbers that are not public.',
    },
    {
      q: 'What do we get if the diagnosis says the days are not fixable?',
      a: 'You get the diagnosis, read out to your CFO and MD, with the signed baseline. You decide what happens next.',
    },
    {
      q: 'Who signs off that the build is done?',
      a: 'The six lines of the definition of done are agreed before the build starts. Each line is checked at go-live.',
    },
  ],
};

/** Stepped content for the Order-to-cash page. */
export const processNotes = [
  { title: 'Input: what stops being typed?', text: 'Orders from mail, PDF, WhatsApp, a photo or a voice note, captured once and checked against the ERP.' },
  { title: 'Work: what stops being chased?', text: 'Helpers match and chase. Your people handle the exceptions and approve what goes out.' },
  { title: 'Output: who gets told what, and when?', text: 'A brief for each person, in the form that person prefers.' },
];

export const tabs = [
  { name: 'See', text: "Every order's stage, age and owner.", title: 'Order book, one view' },
  { name: 'Chase', text: 'Approvals, inspections, papers and payments.', title: 'Chaser, ready to send' },
  { name: 'Tell', text: 'What each person must decide today.', title: 'Monday brief: head of operations' },
];

/** Invented figures, FY17 to FY26. Never replace them with a real company's numbers. */
export const sampleXray = [118, 112, 121, 126, 119, 131, 138, 142, 149, 156];
export const sampleGoodLevel = 120;

export const industries = [
  'Transformers and switchgear',
  'Process and heavy equipment',
  'Machine tools',
  'Defence and aerospace parts',
  'Forgings and precision parts',
];

export const partners = {
  ai: ['Google', 'OpenAI', 'AWS'],
  heritage: ['GitLab', 'Snyk', 'Dynatrace'],
};
