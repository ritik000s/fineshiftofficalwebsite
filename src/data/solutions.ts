/**
 * Solutions, use cases and industries. Source: "Fineshift website blueprint" (v2, 31 Dec 2026),
 * sections 3, 7, 8 and 9. Copy is taken as written. Photos are from the website pack and are representative.
 */

export const goals = [
  {
    slug: 'productivity',
    name: 'Productivity',
    seoTitle: 'Machine and bay productivity with vision AI | Fineshift',
    h1: 'Know where every shift went.',
    lead: 'Run, idle and stop time for every machine and bay, with reasons.',
    card: 'Know what every machine and bay did, shift by shift.',
    roles: ['production', 'maintenance', 'owners'],
    photo: 'ph_floor',
    photoAlt: 'Wide shop floor with machines and parts between them',
    useCases: ['machine-productivity', 'welding-bay-utilisation'],
  },
  {
    slug: 'quality',
    name: 'Quality',
    seoTitle: 'Process and assembly checks with vision AI | Fineshift',
    h1: 'Every step done. Every part present.',
    lead: 'A record for each job, with photo proof at every hold point.',
    card: 'Every step done, every part present, on record.',
    roles: ['quality', 'production'],
    photo: 'ph_panel',
    photoAlt: 'Machine control panel with a touch display',
    useCases: ['process-step-compliance', 'assembly-completeness', 'leak-test-record'],
  },
  {
    slug: 'safety',
    name: 'Safety',
    seoTitle: 'PPE and safety zone detection | Fineshift',
    h1: 'See the unsafe moment as it happens.',
    lead: 'PPE and zone rules checked continuously, reported by zone.',
    card: 'Know when a zone rule is broken, as it happens.',
    roles: ['safety', 'production'],
    photo: 'ph_helmets',
    photoAlt: 'Yellow safety helmets on a steel floor',
    useCases: ['safety-zones'],
  },
];

export type UseCase = {
  slug: string;
  goal: string;
  title: string;
  promise: string;
  sees: string;
  logic: string;
  gets: string;
  limit?: string;
  photo?: { file: string; alt: string };
  industries: string[];
};

export const useCases: UseCase[] = [
  {
    slug: 'machine-productivity',
    goal: 'productivity',
    title: 'Machine productivity',
    promise: 'Know what each machine did, shift by shift.',
    sees: 'Spindle and feed running, job loaded, controller signal',
    logic: 'Run, idle and stop classified; camera cross-checks the controller',
    gets: 'Availability, cycle time and stop reasons per machine and shift',
    limit: 'It will not tell you tool wear or part dimensions.',
    photo: { file: 'ph_spindle', alt: 'Cutting tool working on a metal part' },
    industries: ['heavy-engineering-fabrication', 'auto-engineering-components', 'packaging-filling'],
  },
  {
    slug: 'welding-bay-utilisation',
    goal: 'productivity',
    title: 'Welding bay utilisation',
    promise: 'See how much of the shift is arc time.',
    sees: 'Arc light in each bay; power-source current where available',
    logic: 'Bay time split into arc-on, fit-up and waiting',
    gets: 'Utilisation by bay and shift, and where waiting sits',
    photo: { file: 'ph_weldbay', alt: 'Welding bay with several workstations' },
    industries: ['heavy-engineering-fabrication'],
  },
  {
    slug: 'process-step-compliance',
    goal: 'quality',
    title: 'Process-step compliance',
    promise: 'Every step done, in order, on record.',
    sees: 'The steps performed at the station',
    logic: 'Each step done, in order, the right number of times',
    gets: 'A step record per job and an alert on a missed step',
    industries: ['process-equipment', 'packaging-filling'],
  },
  {
    slug: 'assembly-completeness',
    goal: 'quality',
    title: 'Assembly completeness',
    promise: 'Nothing missing at the hold point.',
    sees: 'The assembly at a hold point under controlled light',
    logic: 'Parts present and placed, against the model’s reference',
    gets: 'Pass or hold with a marked photo; doubtful units go to a person',
    industries: ['auto-engineering-components', 'process-equipment', 'packaging-filling'],
  },
  {
    slug: 'leak-test-record',
    goal: 'quality',
    title: 'Leak-test record',
    promise: 'Proof the test ran its full hold time.',
    sees: 'The unit on the stand and the gauge display',
    logic: 'Test ran for the required time; the instrument stays the measuring device',
    gets: 'A time-stamped record with photos, linked to the serial number',
    photo: { file: 'ph_gauges', alt: 'Pressure gauges on a test rig' },
    industries: ['heavy-engineering-fabrication', 'process-equipment'],
  },
  {
    slug: 'safety-zones',
    goal: 'safety',
    title: 'Safety zones',
    promise: 'Know when a zone rule is broken.',
    sees: 'People and vehicles in marked zones',
    logic: 'PPE worn and restricted zones respected, by zone',
    gets: 'A live alert to the supervisor and a zone trend',
    photo: { file: 'ph_hook', alt: 'Crane hook carrying a load' },
    industries: ['heavy-engineering-fabrication', 'auto-engineering-components'],
  },
];

export type Industry = {
  slug: string;
  name: string;
  headline: string;
  stations: string[];
  useCases: string[];
  photo?: { file: string; alt: string };
};

export const industries: Industry[] = [
  {
    slug: 'heavy-engineering-fabrication',
    name: 'Heavy engineering and fabrication',
    headline: 'Long jobs, big parts, hidden waiting.',
    stations: ['Radial drilling', 'Welding bays', 'Assembly', 'Hydro and leak test'],
    useCases: ['machine-productivity', 'welding-bay-utilisation', 'leak-test-record'],
    photo: { file: 'ph_welder', alt: 'Welder at work in a fabrication bay' },
  },
  {
    slug: 'auto-engineering-components',
    name: 'Auto and engineering components',
    headline: 'Short cycles, many machines, thin margins.',
    stations: ['CNC cells', 'Presses', 'Assembly stations', 'Final inspection'],
    useCases: ['machine-productivity', 'assembly-completeness', 'safety-zones'],
    photo: { file: 'ph_line', alt: 'Production line with a row of machines' },
  },
  {
    slug: 'process-equipment',
    name: 'Process equipment',
    headline: 'Every unit tested, every test on record.',
    stations: ['Fabrication', 'Assembly', 'Pressure test', 'Dispatch'],
    useCases: ['process-step-compliance', 'assembly-completeness', 'leak-test-record'],
    photo: { file: 'ph_pipes', alt: 'Pipework with pressure gauges' },
  },
  {
    slug: 'packaging-filling',
    name: 'Packaging and filling',
    headline: 'Right product, right count, right label.',
    stations: ['Filling lines', 'Capping', 'Labelling', 'Packing and dispatch'],
    useCases: ['machine-productivity', 'process-step-compliance', 'assembly-completeness'],
  },
];

export const useCaseBySlug = (slug: string) => useCases.find((u) => u.slug === slug);
export const goalBySlug = (slug: string) => goals.find((g) => g.slug === slug);
export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
