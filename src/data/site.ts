/**
 * Site-wide data. Source: "Fineshift website blueprint" (v2, 31 Dec 2026), sections 3, 5 and 16.
 * Items marked [founder] in the blueprint are shown with a visible flag until the founder confirms them.
 */
export const company = {
  name: 'Fineshift',
  legalName: 'Fineshift Software Pvt Ltd',
  city: 'Pune',
  founded: 2022,
  email: 'contact@fineshift.com',
  phone: '+91 77589 52973',
  phoneHref: 'tel:+917758952973',
  cin: 'U72501PN2022PTC210340',
};

/** Form endpoint. Empty until the founder supplies it, so the form shows the error message. */
export const leadEndpoint = '';

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

/** Main navigation, blueprint section 3. Solutions and Industries open a short list. */
export const navLinks: NavItem[] = [
  { label: 'Platform', href: '/platform/' },
  {
    label: 'Solutions',
    children: [
      { label: 'Productivity', href: '/solutions/productivity/' },
      { label: 'Quality', href: '/solutions/quality/' },
      { label: 'Safety', href: '/solutions/safety/' },
    ],
  },
  {
    label: 'Industries',
    children: [
      { label: 'Heavy engineering and fabrication', href: '/industries/heavy-engineering-fabrication/' },
      { label: 'Auto and engineering components', href: '/industries/auto-engineering-components/' },
      { label: 'Process equipment', href: '/industries/process-equipment/' },
      { label: 'Packaging and filling', href: '/industries/packaging-filling/' },
    ],
  },
  { label: 'How we engage', href: '/engage/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Company', href: '/company/' },
];

/** Enterprise customers of the technology services business. Logos from the website pack; see the founder checklist. */
export const customerLine = 'Enterprise customers of Fineshift’s technology services.';
export const customers = [
  { file: '01-toyota.png', name: 'Toyota' },
  { file: '02-tata.png', name: 'Tata' },
  { file: '03-adani.png', name: 'Adani' },
  { file: '04-infosys.png', name: 'Infosys' },
  { file: '05-flipkart.png', name: 'Flipkart' },
  { file: '06-phonepe.png', name: 'PhonePe' },
  { file: '07-bajajfinserv.png', name: 'Bajaj Finserv' },
  { file: '08-hdfclife.png', name: 'HDFC Life' },
  { file: '09-tataaia.png', name: 'Tata AIA Life Insurance' },
  { file: '10-kotakmf.png', name: 'Kotak Mahindra Mutual Fund' },
  { file: '11-myntra.png', name: 'Myntra' },
  { file: '12-groww.png', name: 'Groww' },
];

/** The four company facts, blueprint section 5. All four need founder confirmation. */
export const facts = [
  { value: '2022', label: 'Founded in Pune' },
  { value: 'About 60', label: 'People in engineering and delivery' },
  { value: '12+', label: 'Large enterprise customers of our technology services' },
  { value: '5 working days', label: 'From your photos to a written feasibility note' },
];

/** The six buyer roles, blueprint sections 2 and 5. */
export const roles = [
  {
    id: 'production',
    tab: 'Plant and production',
    question: 'Where did the shift go?',
    gets: ['Run, idle and stop time by machine', 'Stop reasons, not just stop counts', 'Shift against shift, on the same basis'],
  },
  {
    id: 'quality',
    tab: 'Quality',
    question: 'Was every step done?',
    gets: ['A step record for every job', 'Marked photos at each hold point', 'An alert before the job moves on'],
  },
  {
    id: 'safety',
    tab: 'Safety',
    question: 'Are zone rules followed?',
    gets: ['Live alerts to the supervisor', 'PPE and restricted-zone checks', 'Trends by zone, not by person'],
  },
  {
    id: 'maintenance',
    tab: 'Maintenance',
    question: 'Which stops keep repeating?',
    gets: ['Short stops nobody logs', 'Stop patterns by machine', 'Evidence for the next maintenance plan'],
  },
  {
    id: 'owners',
    tab: 'Owners and finance',
    question: 'Do I need another machine?',
    gets: ['True utilisation before you buy capacity', 'Fixed scope and written acceptance criteria', 'You own the hardware and the data'],
  },
  {
    id: 'it',
    tab: 'IT and digital',
    question: 'Does it fit our systems?',
    gets: ['Runs inside your plant', 'OPC UA, MQTT and REST', 'Feeds MES, SAP and your IoT platform'],
  },
];

/** The eight questions of the FAQ, blueprint section 5. Used on Home and Resources. */
export const faq = [
  {
    q: 'What do you need from us to start?',
    a: 'Photos or a short video of the station, and what you want to know about it.',
  },
  {
    q: 'What can a camera not do?',
    a: 'It cannot measure what it cannot see: internal defects, hidden faces, or tolerances finer than the optics allow. We tell you at the feasibility stage, and we decline jobs that will not work.',
  },
  {
    q: 'Can you use our existing CCTV?',
    a: 'Sometimes, for zone safety and broad activity. Station-level measurement usually needs an industrial camera and proper lighting.',
  },
  {
    q: 'Does it need the internet?',
    a: 'No. It runs on a PC inside your plant.',
  },
  {
    q: 'Does it monitor individual workers?',
    a: 'No. Reports are by station, machine, zone and shift.',
  },
  {
    q: 'How long does a first station take?',
    a: 'The planning figure is 16 to 20 weeks, including the trial.',
    founder: 'Confirm the stated range before launch.',
  },
  {
    q: 'How is it priced?',
    a: 'A one-time set-up fee and a yearly support contract with written contents. You buy the cameras and PC directly. You get a fixed quote after the feasibility check.',
    founder: 'Approve the pricing structure before launch.',
  },
  {
    q: 'Who owns the hardware and data?',
    a: 'You do.',
  },
];
