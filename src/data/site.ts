/**
 * All editable content in one place.
 * Rule from the brief: a number stays `approved: false` until its source is checked and Amit approves it.
 */

export const company = {
  // Leave a value empty until Amit confirms it. The page then shows a placeholder.
  phone: '', // e.g. '+91 00000 00000'
  whatsapp: '', // WhatsApp Business number, with country code
  email: '',
  registeredOffice: '',
  cin: '',
  grievanceContact: '',
  lastUpdated: '',
};

const digits = (value: string) => value.replace(/\D/g, '');
export const callLink = company.phone ? `tel:+${digits(company.phone)}` : '#contact';
export const whatsappLink = company.whatsapp ? `https://wa.me/${digits(company.whatsapp)}` : '#contact';

export interface Fact {
  value: string;
  approved: boolean;
}

export const facts = {
  stockDays: { value: '92 days', approved: false },
  dueDays: { value: '107 days', approved: false },
  workingCapital: { value: '133 days', approved: false },
  profitToCash: { value: '31%', approved: false },
  inspectionCalls: { value: '40 of 75', approved: false },
} satisfies Record<string, Fact>;

/** Lines that light up while scrolling. The last one is shown in lime. */
export const story = [
  'The orders are there.',
  'The dispatch moved to next quarter.',
  'The inspection was late. The invoice waited.',
  'Your ERP recorded it all.',
  'Nobody chased it. Now our helpers do.',
];

/** `line` and `fill` are the SVG paths of each icon. */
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
    line: 'M6 60V26h52v34M58 36h17l13 13v13h-9M65 62H32M17 62H6v-4M24 55a7.500 7.500 0 1 0 .1 0zM72 55a7.500 7.500 0 1 0 .1 0zM16 34h32v18H16z',
    fill: 'M16 34h32v18H16z',
  },
  {
    name: 'Bill',
    stuck: 'The goods have left. The invoice has not.',
    help: 'Flags every dispatch that has no invoice.',
    line: 'M27 6h42v66l-7-6-7 6-7-6-7 6-7-6-7 6zM37 18h22M37 28h22M37 40h22v14H37z',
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

export const tabs = [
  { name: 'See', text: "Every order's stage, age and owner.", title: 'Order book, one view' },
  { name: 'Chase', text: 'Approvals, inspections, papers and payments.', title: 'Chaser, ready to send' },
  { name: 'Tell', text: 'What each person must decide today.', title: 'Monday brief: head of operations' },
];

/** Invented orders for the illustration. `at` is the desk (1 to 8) where the order is now. */
export const orders = [
  { id: 'Order 2217', at: 5, stuck: true, note: 'Inspection not booked' },
  { id: 'Order 2198', at: 2, stuck: true, note: 'Drawing: nine days' },
  { id: 'Order 2164', at: 7, stuck: true, note: 'No invoice yet' },
  { id: 'Order 2171', at: 4, stuck: false, note: 'On time' },
  { id: 'Order 2150', at: 8, stuck: false, note: 'Payment due Friday' },
];

const weeks = (count: number) => Array.from({ length: count }, () => ({ colour: '#0a6660', span: 1 }));

export const steps = [
  {
    name: 'Cash X-ray',
    time: 'Free, before the first call',
    text: 'One page: days stuck, your own good years, your peers, the gap in ₹\u00a0Cr.',
    blocks: [{ colour: '#ffb21a', span: 1 }],
  },
  {
    name: 'Diagnosis',
    time: '4 weeks, a fixed fee',
    text: 'Where the days sit and which are fixable. The fee is adjusted against the build.',
    blocks: weeks(4),
  },
  {
    name: 'Build',
    time: '12 weeks',
    text: 'Every order on one screen, helpers chasing, a daily brief for each role.',
    blocks: weeks(12),
  },
  {
    name: 'Run',
    time: 'Every month',
    text: 'We keep it running and report days and cash to you.',
    blocks: [{ colour: '#8fb31e', span: 6 }],
  },
];

/** Invented figures, FY17 to FY26. Never replace them with a real company's numbers. */
export const sampleXray = [118, 112, 121, 126, 119, 131, 138, 142, 149, 156];
