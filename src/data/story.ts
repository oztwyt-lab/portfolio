export type EraId = 'university' | 'operations' | 'consulting' | 'adtech' | 'product' | 'ai';

export interface StoryLink {
  label: string;
  url: string;
  kind?: 'pdf' | 'doi' | 'external';
}

export interface StoryMetric {
  value: string;
  label: string;
}

export interface StoryChapter {
  id: string;
  plateNumber: string;
  era: EraId;
  eraLabel: string;
  isSubMilestone?: boolean;
  parentSpan?: string;
  period: string;
  shortYear: string;
  location: string;
  organization: string;
  role: string;
  title: string;
  italicWord?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  metrics?: StoryMetric[];
  links?: StoryLink[];
  accent: string;
  accentSoft: string;
  accentBorder: string;
  badgeLabel: string;
  illustrationKey:
    | 'yeditepe'
    | 'ibm'
    | 'teksan'
    | 'robotaxi'
    | 'thesis'
    | 'tosyali'
    | 'insight'
    | 'digital-turbine'
    | 'appsamurai'
    | 'ai-consultant';
}

export const PROFILE = {
  name: 'Oguz Aydiner',
  shortName: 'OGUZ AYDINER',
  headline: 'From circuits & traffic nodes to',
  headlineAccent: 'data, product & AI agents.',
  tagline:
    'Electrical & Electronics Engineer turned Product Data Analyst and AI Consultant — 4+ years turning messy signals into decisions across supply chains, adtech mergers, SDKs serving millions, and daily agentic workflows.',
  location: 'Çekmeköy, Istanbul, Turkey',
  email: 'ozaydinerr@gmail.com',
  phone: '+90 531 708 0439',
  phoneHref: 'tel:+905317080439',
  linkedin: 'https://www.linkedin.com/in/oguzaydiner',
  linkedinDisplay: 'linkedin.com/in/oguzaydiner',
  paperPdf: 'http://www.warse.org/IJETER/static/pdf/file/ijeter049112021.pdf',
  paperDoi: 'https://doi.org/10.30534/ijeter/2021/049112021',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'yeditepe',
    plateNumber: '01',
    era: 'university',
    eraLabel: 'University Years',
    period: '2016 — 2021',
    shortYear: '2016',
    location: 'Istanbul, Turkey',
    organization: 'Yeditepe University',
    role: 'B.Sc. Electrical & Electronics Engineering',
    title: 'Where the engineering mindset started',
    italicWord: 'engineering',
    summary:
      'Five formative years studying circuits, signals, embedded systems, and systems thinking. Along the way, campus programs, a factory floor, an autonomous car, and a published smart-city thesis pulled me steadily toward data and intelligent systems.',
    highlights: [
      'Built strong analytical fundamentals in math, electronics, control systems, and software.',
      'Used summers and team projects to bridge theory with physical hardware, data, and real-world constraints.',
      'Graduated in 2021 with peer-reviewed research already accepted for publication.',
    ],
    tags: ['Electrical & Electronics', 'Systems Thinking', 'Control & Signals', 'IoT'],
    metrics: [
      { value: '5 yrs', label: 'B.Sc. EEE' },
      { value: '4', label: 'Key Milestones' },
    ],
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    accentBorder: 'rgba(245, 158, 11, 0.35)',
    badgeLabel: 'CHAPTER 01 · FOUNDATION',
    illustrationKey: 'yeditepe',
  },
  {
    id: 'ibm-ambassador',
    plateNumber: '02',
    era: 'university',
    eraLabel: 'University Years',
    isSubMilestone: true,
    parentSpan: 'Inside 2016–2021 · Yeditepe University',
    period: 'July 2018',
    shortYear: '2018',
    location: 'Campus Program · 1 Month',
    organization: 'IBM',
    role: 'IBM Ambassador',
    title: 'First spark with data & teaching others',
    italicWord: 'teaching',
    summary:
      'A fast-paced July program where I trained on hands-on projects combining Raspberry Pi, SPSS, Python, and IBM Watson — then turned around and hosted workshops to bring those tools to fellow engineering students.',
    highlights: [
      'Trained across hardware-to-cloud workflows using Raspberry Pi, SPSS, Python, and IBM Watson.',
      'Organized and led student workshops introducing IBM Watson capabilities to university engineers.',
      'Learned early that translating technical tools for a room matters as much as building with them.',
    ],
    tags: ['IBM Watson', 'Python', 'SPSS', 'Raspberry Pi', 'Workshops'],
    accent: '#3B82F6',
    accentSoft: 'rgba(59, 130, 246, 0.14)',
    accentBorder: 'rgba(59, 130, 246, 0.35)',
    badgeLabel: 'UNI MILESTONE · JUL 2018',
    illustrationKey: 'ibm',
  },
  {
    id: 'teksan-intern',
    plateNumber: '03',
    era: 'university',
    eraLabel: 'University Years',
    isSubMilestone: true,
    parentSpan: 'Inside 2016–2021 · Yeditepe University',
    period: 'August 2018',
    shortYear: '2018',
    location: 'Istanbul, Turkey · Internship',
    organization: 'Teksan',
    role: 'Engineering Intern — Manufacturing & Assembly',
    title: 'On the factory floor with real iron & ERP',
    italicWord: 'real iron',
    summary:
      'Right after IBM, I stepped straight onto the electrical manufacturing and assembly line at Teksan — wiring and assembling industrial generator panels while getting my first glimpse into enterprise SAP ABAP workflows.',
    highlights: [
      'Worked directly in electrical manufacturing and assembly, building generator control panels.',
      'Gained hands-on exposure to SAP ABAP tools connecting shop-floor work with enterprise systems.',
      'Saw firsthand how operational bottlenecks turn into measurable cost and scheduling problems.',
    ],
    tags: ['Electrical Panels', 'Generator Systems', 'SAP ABAP', 'Manufacturing'],
    accent: '#F97316',
    accentSoft: 'rgba(249, 115, 22, 0.14)',
    accentBorder: 'rgba(249, 115, 22, 0.35)',
    badgeLabel: 'UNI MILESTONE · AUG 2018',
    illustrationKey: 'teksan',
  },
  {
    id: 'robotaxi',
    plateNumber: '04',
    era: 'university',
    eraLabel: 'University Years',
    isSubMilestone: true,
    parentSpan: 'Inside 2016–2021 · Yeditepe University',
    period: '2019',
    shortYear: '2019',
    location: 'Robotaxi Competition',
    organization: 'Yeditepe Autonomous Vehicle Team',
    role: 'Design Engineer',
    title: 'Designing an autonomous ride to 4th place',
    italicWord: '4th place',
    summary:
      'As a Design Engineer on the Yeditepe Autonomous Vehicle team, I collaborated on engineering an autonomous vehicle for the Robotaxi competition — turning specs, iterations, and late-night track testing into a 4th place finish.',
    highlights: [
      'Contributed as Design Engineer on the Yeditepe Autonomous Vehicle competition build.',
      'Iterated on vehicle design decisions under strict competition constraints and tight timelines.',
      'Placed 4th overall in the Robotaxi competition.',
    ],
    tags: ['Autonomous Vehicles', 'Design Engineering', 'Prototyping', 'Team Execution'],
    metrics: [
      { value: '4th', label: 'Competition Finish' },
      { value: '2019', label: 'Season' },
    ],
    accent: '#EF4444',
    accentSoft: 'rgba(239, 68, 68, 0.14)',
    accentBorder: 'rgba(239, 68, 68, 0.35)',
    badgeLabel: 'UNI MILESTONE · 2019',
    illustrationKey: 'robotaxi',
  },
  {
    id: 'graduation-thesis',
    plateNumber: '05',
    era: 'university',
    eraLabel: 'University Years',
    isSubMilestone: true,
    parentSpan: 'Inside 2016–2021 · Yeditepe University',
    period: '2020 — Nov 2021',
    shortYear: '2020',
    location: 'Published in IJETER · Vol. 9, No. 11',
    organization: 'Senior Graduation Project',
    role: 'Lead Author (with Adnan Kavak)',
    title: 'Smart-city traffic systems, published',
    italicWord: 'published',
    summary:
      'Submitted in 2020 and published in IJETER in November 2021: an IoT-based Intelligent Traffic Management System simulated in CupCarbon that classifies congestion using sensor data, adapts signal timing, and reroutes incoming vehicles dynamically.',
    highlights: [
      'Architected 4 cooperating subsystems: Test Operation, Supervisory, Traffic Light, and Pathfinder.',
      'Simulated real-time congestion detection, dynamic lights, and alternate routing on CupCarbon.',
      'Published in the International Journal of Emerging Trends in Engineering Research (pp. 1387–1394).',
    ],
    tags: ['IoT', 'CupCarbon', 'Smart Cities', 'Routing Logic', 'Published Research'],
    metrics: [
      { value: '4', label: 'IoT Subsystems' },
      { value: 'IJETER', label: 'Vol. 9, No. 11' },
    ],
    links: [
      { label: 'Read Paper (PDF)', url: PROFILE.paperPdf, kind: 'pdf' },
      { label: 'DOI: 10.30534/ijeter', url: PROFILE.paperDoi, kind: 'doi' },
    ],
    accent: '#14B8A6',
    accentSoft: 'rgba(20, 184, 166, 0.14)',
    accentBorder: 'rgba(20, 184, 166, 0.35)',
    badgeLabel: 'PUBLISHED THESIS · 2020–2021',
    illustrationKey: 'thesis',
  },
  {
    id: 'tosyali',
    plateNumber: '06',
    era: 'operations',
    eraLabel: 'Operations',
    period: 'Feb 2021 — Oct 2021',
    shortYear: '2021',
    location: 'Istanbul, Turkey',
    organization: 'Tosyalı Machinery',
    role: 'Procurement & Operations Analyst',
    title: 'Straight from graduation to global supply chains',
    italicWord: 'global',
    summary:
      'My first full-time role began right as I finished university. Sourcing international manufacturers, negotiating pricing, coordinating shipments, and aligning procurement directly with live factory demand taught me how analysis translates straight to the bottom line.',
    highlights: [
      'Saved an estimated $200–300K by sourcing optimal manufacturers, negotiating 3–5% price reductions, and selecting cost-effective logistics partners.',
      'Served as primary contact for international vendor coordination and end-to-end shipment-delay resolution.',
      'Balanced lead times, supplier risk, and production schedules across international supply chains.',
    ],
    tags: ['Procurement Analytics', 'Vendor Negotiation', 'Supply Chain', 'B2B Operations'],
    metrics: [
      { value: '$200–300K', label: 'Est. Savings' },
      { value: '3–5%', label: 'Price Reductions' },
    ],
    accent: '#0EA5E9',
    accentSoft: 'rgba(14, 165, 233, 0.14)',
    accentBorder: 'rgba(14, 165, 233, 0.35)',
    badgeLabel: 'CHAPTER 02 · FIRST ROLE',
    illustrationKey: 'tosyali',
  },
  {
    id: 'insight',
    plateNumber: '07',
    era: 'consulting',
    eraLabel: 'BI Consulting',
    period: 'Jan 2022 — Aug 2022',
    shortYear: '2022',
    location: 'Istanbul, Turkey',
    organization: 'Insight Software & Consulting',
    role: 'BI & Analytics Consultant',
    title: 'Turning spreadsheets into self-service BI',
    italicWord: 'self-service',
    summary:
      'Moved full-time into analytics consulting — helping enterprise teams stop wrestling with manual reports and actually trust their dashboards. Every client engagement combined scoping, technical delivery, and live enablement.',
    highlights: [
      'Led BI training and enablement sessions for enterprise clients who subsequently purchased Microsoft BI products, turning education into commercial outcomes.',
      'Scoped business requirements end-to-end and built dashboards aligned to real decision-making workflows.',
      'Reduced manual reporting overhead and empowered business teams with self-service analytics.',
    ],
    tags: ['Power BI', 'Enterprise Training', 'Requirements Scoping', 'Data Storytelling'],
    metrics: [
      { value: 'B2B', label: 'Enterprise Clients' },
      { value: 'E2E', label: 'Scoping → Delivery' },
    ],
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    accentBorder: 'rgba(16, 185, 129, 0.35)',
    badgeLabel: 'CHAPTER 03 · CONSULTING',
    illustrationKey: 'insight',
  },
  {
    id: 'digital-turbine',
    plateNumber: '08',
    era: 'adtech',
    eraLabel: 'AdTech Scale',
    period: 'Sep 2022 — Dec 2024',
    shortYear: '2022',
    location: 'Istanbul, Turkey',
    organization: 'Digital Turbine',
    role: 'Data Analyst — Business Intelligence',
    title: 'Unifying a triple merger into one source of truth',
    italicWord: 'one source',
    summary:
      'Two-plus years inside a massive adtech convergence — Fyber, AdColony, and Digital Turbine becoming one. I took raw, unexplored Data.ai feeds and architected the central campaign data asset that five departments ended up relying on every day.',
    highlights: [
      'Built the central campaign data source from scratch during the Fyber–AdColony–Digital Turbine triple merger.',
      'Powered dashboards across BI, Product, Account Management, Marketing, and Leadership tracking hundreds of campaigns at scale.',
      'Delivered cross-functional analyses including DSP domain reporting, unlocking operational efficiency and revenue gains.',
    ],
    tags: ['SQL', 'Data Modeling', 'Tableau', 'QuickSight', 'Data.ai', 'Post-Merger BI'],
    metrics: [
      { value: '3 → 1', label: 'Merged Data Asset' },
      { value: '5 Teams', label: 'Org-Wide Adoption' },
    ],
    accent: '#A855F7',
    accentSoft: 'rgba(168, 85, 247, 0.14)',
    accentBorder: 'rgba(168, 85, 247, 0.35)',
    badgeLabel: 'CHAPTER 04 · ADTECH SCALE',
    illustrationKey: 'digital-turbine',
  },
  {
    id: 'appsamurai',
    plateNumber: '09',
    era: 'product',
    eraLabel: 'Product & Fraud',
    period: 'Feb 2025 — Jan 2026',
    shortYear: '2025',
    location: 'Istanbul, Turkey',
    organization: 'AppSamurai',
    role: 'Product Data Analyst',
    title: 'Funnels for millions, radar for fraud',
    italicWord: 'millions',
    summary:
      'Stepped right into the product layer of an offerwall SDK serving millions of users. From mapping drop-offs and running UI/UX A/B tests to spotting abnormal event velocity and shutting down fraudulent payouts, every query shaped the roadmap.',
    highlights: [
      'Uncovered an offerwall SDK fraud scheme across 40–50 accounts via abnormal event velocity analysis, leading to blacklisting and protected advertiser revenue.',
      'Owned end-to-end customer journey & funnel analysis across millions of users, driving feature prioritization with product leadership.',
      'Designed and led A/B testing programs on UI/UX changes with crisp go/no-go stakeholder recommendations.',
      'Defined the company-wide core metrics framework: completion rate, time-to-event, and engagement depth.',
    ],
    tags: ['Product Analytics', 'A/B Testing', 'Fraud Detection', 'BigQuery', 'Python', 'SDKs'],
    metrics: [
      { value: 'Millions', label: 'SDK Users Analyzed' },
      { value: '40–50', label: 'Fraud Accounts Flagged' },
    ],
    accent: '#22C55E',
    accentSoft: 'rgba(34, 197, 94, 0.14)',
    accentBorder: 'rgba(34, 197, 94, 0.35)',
    badgeLabel: 'CHAPTER 05 · PRODUCT IMPACT',
    illustrationKey: 'appsamurai',
  },
  {
    id: 'ai-consultant',
    plateNumber: '10',
    era: 'ai',
    eraLabel: 'Now · AI',
    period: '2026 — Present',
    shortYear: '2026',
    location: 'Istanbul · Global',
    organization: 'Independent Practice',
    role: 'AI Consultant',
    title: 'Working alongside agents, every single day',
    italicWord: 'agents',
    summary:
      'Today I bridge years of real-world analytics, product thinking, and engineering fundamentals with the frontier of AI. I stay close to every new shift, live inside agentic workflows daily, test what actually holds up, and help turn AI capabilities into practical leverage.',
    highlights: [
      'Tracking rapid developments across foundation models, reasoning systems, and multi-agent tooling.',
      'Working with AI agents daily — designing, stress-testing, and refining end-to-end workflows.',
      'Exploring where human judgment + analytics rigor combine with autonomous execution for real business value.',
    ],
    tags: ['AI Consulting', 'Agentic Workflows', 'Evaluation & Testing', 'Prompt Systems', 'Automation'],
    metrics: [
      { value: 'Daily', label: 'Agent Orchestration' },
      { value: 'Open', label: 'For Collabs & Roles' },
    ],
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    accentBorder: 'rgba(56, 189, 248, 0.42)',
    badgeLabel: 'CHAPTER 06 · RIGHT NOW',
    illustrationKey: 'ai-consultant',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'AI & Agent Workflows',
    accent: '#38BDF8',
    items: [
      'AI Consulting',
      'Agent Orchestration',
      'Workflow Design',
      'Capability Testing',
      'Rapid Prototyping',
      'Applied Automation',
    ],
  },
  {
    title: 'Product & Experimentation',
    accent: '#22C55E',
    items: [
      'Product Analytics',
      'A/B Testing',
      'KPI & Metrics Frameworks',
      'Funnel & Journey Analysis',
      'Fraud Detection',
      'Executive Storytelling',
    ],
  },
  {
    title: 'Data & Platforms',
    accent: '#A855F7',
    items: [
      'SQL (BigQuery, Databricks, Athena)',
      'Python (Pandas)',
      'Tableau',
      'Power BI',
      'Amazon QuickSight',
      'GCP · AWS · Jira',
    ],
  },
  {
    title: 'Domains Lived',
    accent: '#F59E0B',
    items: [
      'Mobile Advertising & Adtech',
      'Mobile Gaming',
      'Offerwall / SDK Products',
      'Post-Merger Integration',
      'B2B & Enterprise BI',
      'Supply Chain & Procurement',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
  },
  {
    title: 'Google Advanced Data Analytics Professional Certificate',
    issuer: 'Google',
  },
];

export const LANGUAGES = [
  { name: 'Turkish', level: 'Native' },
  { name: 'English', level: 'IELTS 8.0' },
];
