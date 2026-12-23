export type BranchId = 'all' | 'film' | 'kpfx' | 'labs';

export interface TimelineNode {
  id: string;
  title: string;
  branch: Exclude<BranchId, 'all'>;
  company: string;
  category: string;
  year: string;
  status: 'Released' | 'In Post' | 'Live' | 'Studio' | 'Prototype' | 'Delivered';
  tagline: string;
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
  pos: [number, number, number];
  url?: string;
  urlLabel?: string;
  image?: string;
}

export const BRANCH_META: Record<
  BranchId,
  {
    code: string;
    label: string;
    title: string;
    subtitle: string;
    accent: string;
    hex: number;
    cam: [number, number, number];
    look: [number, number, number];
  }
> = {
  all: {
    code: '00',
    label: 'All Timelines',
    title: 'Stories Have Always Been The Job',
    subtitle:
      'Every vertical flows from one trunk: cinema (KP Film Works), independent VFX (KPFX INC.), and servicing & systems (KP Labs).',
    accent: '#F59E0B',
    hex: 0xf59e0b,
    cam: [0, 1.8, 14.2],
    look: [0, 1.2, 0],
  },
  film: {
    code: '01',
    label: 'KP Film Works',
    title: 'KP Film Works',
    subtitle:
      'Tamil screenwriting & direction. Brutalism, sea-bound horror-adventure, and viral storytelling.',
    accent: '#F59E0B',
    hex: 0xf59e0b,
    cam: [-6.8, 2.2, 7.6],
    look: [-3.8, 1.3, 1.4],
  },
  kpfx: {
    code: '02',
    label: 'KPFX INC.',
    title: 'KPFX INC.',
    subtitle:
      'Independent VFX company separate from KP Labs. Built for EXR round-tripping and full-size, in-motion QC.',
    accent: '#EF4444',
    hex: 0xef4444,
    cam: [2.4, 2.8, -8.6],
    look: [0.6, 2.1, -3.8],
  },
  labs: {
    code: '03',
    label: 'KP Labs',
    title: 'KP Labs',
    subtitle:
      'Servicing, AI filmmaking OS, quant execution engines, public web platforms, and interactive 3D worlds.',
    accent: '#10B981',
    hex: 0x10b981,
    cam: [7.6, 2.6, 7.0],
    look: [4.1, 2.2, 1.0],
  },
};

export const PUBLIC_IDENTITY = {
  name: 'Kamal Prakash',
  monogram: 'KP',
  handle: '@storyteller_kp',
  labsHandle: '@kplabs_inc',
  location: 'Chennai, India',
  coordinates: '13.0827° N, 80.2707° E',
  portrait: './images/kamal-portrait.jpg',
  bio: 'Tamil screenwriter and director behind KP Film Works, founder of KPFX INC., and builder of KP Labs. Engineering cinema-grade worlds, AI-native creative tools, quant systems, and public platforms.',
  socials: [
    { label: 'X / Storyteller', handle: '@storyteller_kp', url: 'https://x.com/storyteller_kp' },
    { label: 'X / KP Labs', handle: '@kplabs_inc', url: 'https://x.com/kplabs_inc' },
    { label: 'GitHub', handle: 'pkamalssn', url: 'https://github.com/pkamalssn' },
    { label: 'LinkedIn', handle: 'storytellerkp', url: 'https://linkedin.com/in/storytellerkp' },
  ],
};

export const TIMELINE_NODES: TimelineNode[] = [
  // 01 // KP FILM WORKS
  {
    id: 'highway-kaadhali',
    title: 'Highway Kaadhali',
    branch: 'film',
    company: 'KP Film Works',
    category: 'Short Film · Viral Breakout',
    year: '2017',
    status: 'Released',
    tagline: '4M+ views in 4–5 months, starring Pradeep Ranganathan.',
    summary:
      'The breakout short film that established Kamal Prakash’s voice and opened the doors to Tamil feature cinema.',
    role: 'Writer & Director',
    highlights: [
      '4M+ organic views within months of release',
      'Starring Pradeep Ranganathan',
      'Multiple awards and industry recognition',
    ],
    stack: ['Direction', 'Screenplay', 'Viral Storytelling'],
    pos: [-2.8, -1.5, 1.2],
  },
  {
    id: 'morattu-single',
    title: 'Morattu Single',
    branch: 'film',
    company: 'KP Film Works',
    category: 'Short Film · Comedy',
    year: '2018',
    status: 'Released',
    tagline: 'Cult internet comedy hit made with Pradeep Ranganathan.',
    summary:
      'An unexpected viral comedy hit built for pure fun with friends, proving instinct and rhythm travel fast online.',
    role: 'Director',
    highlights: ['Viral internet sensation', 'Collaborated with Pradeep Ranganathan'],
    stack: ['Direction', 'Comedy', 'Pacing'],
    pos: [-3.9, -0.2, 2.5],
  },
  {
    id: 'kingston',
    title: 'Kingston',
    branch: 'film',
    company: 'KP Film Works',
    category: 'Feature Film · Sea Fantasy Horror',
    year: '2025',
    status: 'Released',
    tagline: 'India’s first sea fantasy adventure — ~3,000 VFX shots & ZEE5 blockbuster.',
    summary:
      'Written and directed by Kamal Prakash (released March 7, 2025). A high-scale maritime fantasy-horror adventure across 216+ AP/TG screens and millions of streaming minutes on ZEE5 Tamil & Telugu.',
    role: 'Writer & Director',
    highlights: [
      '~3,000 VFX shots supervised from pre-vis to DI',
      '216+ theatrical screens across AP & TG',
      'ZEE5 Tamil & Telugu streaming blockbuster',
    ],
    stack: ['Screenwriting', 'Direction', 'VFX Supervision', 'Anamorphic'],
    pos: [-4.4, 1.5, 1.9],
    url: 'https://www.youtube.com/playlist?list=PL0TuWWSBjOWcFbaMFfmdVvO8bWFjgXvBx',
    urlLabel: 'Watch Kingston Playlist',
    image: './images/kingston-main.jpg',
  },
  {
    id: 'cbi-ragothaman',
    title: 'CBI Ragothaman',
    branch: 'film',
    company: 'KP Film Works',
    category: 'Feature Film · Investigative Thriller',
    year: '2026–27',
    status: 'In Post',
    tagline: '54 shooting days wrapped across 6 cities — currently in post-production.',
    summary:
      'Next feature film with producer Venu Kunnappilly. Shot across Chennai, Coimbatore, Palakkad, Pollachi, Wayanad, and Mysore, now in active edit and post-production.',
    role: 'Writer & Director',
    highlights: [
      '54 shooting days wrapped across Tamil Nadu, Kerala, and Karnataka',
      'Produced with Venu Kunnappilly',
      'Active edit & post-production',
    ],
    stack: ['Direction', 'Screenplay', 'Post-Production'],
    pos: [-5.1, 3.6, 0.7],
    image: './images/kingston-ott.jpg',
  },

  // 02 // KPFX INC. (SEPARATE VFX COMPANY)
  {
    id: 'kpfx-studio',
    title: 'KPFX INC.',
    branch: 'kpfx',
    company: 'KPFX INC.',
    category: 'Independent VFX Company',
    year: '2026',
    status: 'Studio',
    tagline: 'Separate boutique VFX company built for speed, precision, and EXR fidelity.',
    summary:
      'Founded out of supervising 3,000+ shots on Kingston. KPFX INC. operates independently from KP Labs as a dedicated VFX house delivering clean-up, CG, floor replacement, and DI-ready EXRs.',
    role: 'Founder & VFX Supervisor',
    highlights: [
      'Mac-first boutique VFX pipeline & per-shot cost ledger',
      'Direct EXR round-tripping to DI houses',
      '41-shot clean-up & floor replacement commercial/MV deliveries',
    ],
    stack: ['EXR Pipeline', 'Compositing', 'VFX Supervision'],
    pos: [0.4, 1.3, -3.5],
  },
  {
    id: 'kpfx-qc',
    title: 'EXR & Shot QC Desk',
    branch: 'kpfx',
    company: 'KPFX INC.',
    category: 'KPFX Pipeline · Quality Control',
    year: '2026',
    status: 'Live',
    tagline: '“Final VFX means audited by us: full size, in motion.”',
    summary:
      'Custom internal shot-review dashboard and auditing discipline ensuring every frame returned to DI passes full-resolution motion inspection.',
    role: 'VFX Supervisor & Architect',
    highlights: [
      'Custom shot review dashboard for artists and supervisors',
      'Full-resolution, in-motion frame auditing',
    ],
    stack: ['Review Dashboard', 'Color Pipeline', 'QC'],
    pos: [0.9, 3.5, -4.6],
  },

  // 03 // KP LABS (SERVICING, AI, QUANT & WEB)
  {
    id: 'wroom',
    title: 'WROOM',
    branch: 'labs',
    company: 'KP Labs',
    category: 'KP Labs · AI Writers’ Room',
    year: '2026',
    status: 'Live',
    tagline: 'Nine specialized story personas plus a Showrunner in one writers’ room.',
    summary:
      'The Write pillar of KP Labs’ Write / Manage / Distribute suite. OLED-black, sharp-edged AI writers’ room built for real screenplay structure and beat iteration.',
    role: 'Founder & Architect',
    highlights: [
      '9 distinct story personas orchestrated by a Showrunner agent',
      'Engineered for screenplay structure, not generic chat',
    ],
    stack: ['TypeScript', 'LLM Orchestration', 'Screenplay Systems'],
    pos: [3.2, 0.2, 1.5],
    url: 'https://wroomhq.com',
    urlLabel: 'wroomhq.com',
    image: './images/kplabs-studio.jpg',
  },
  {
    id: 'krewhq',
    title: 'KREWHQ',
    branch: 'labs',
    company: 'KP Labs',
    category: 'KP Labs · Preproduction OS (The Floor)',
    year: '2026',
    status: 'Live',
    tagline: 'Offline-first film preproduction OS + BOBBY AI assistant.',
    summary:
      'The Manage pillar of KP Labs, battle-tested on Kamal Prakash’s own feature sets. Unifies scheduling, rate cards, unit attendance, and BOBBY preproduction intelligence.',
    role: 'Founder & Builder',
    highlights: [
      'BOBBY AI assistant for rapid preproduction breakdowns',
      'Offline-capable unit ledger built for real film locations',
    ],
    stack: ['React', 'Offline-First Sync', 'AI Assistant'],
    pos: [4.2, 1.3, 2.3],
    url: 'https://krewhq.in',
    urlLabel: 'krewhq.in',
  },
  {
    id: 'skrip-editbot',
    title: 'SKRIP & KP Edit Bot',
    branch: 'labs',
    company: 'KP Labs',
    category: 'KP Labs · Vault & Edit Automation',
    year: '2026',
    status: 'Delivered',
    tagline: 'NDA-gated watermarked script vault + automated showreel edit tooling.',
    summary:
      'SKRIP (The Vault) handles secure multilingual script distribution with dynamic watermarking. KP Edit Bot powers automated timeline assembly for Radaan event showreel workflows (videos remain private).',
    role: 'Creator & Architect',
    highlights: [
      'Dynamic per-reviewer watermarking & NDA gates',
      'KP Edit Bot accelerating Radaan event showreel assembly',
    ],
    stack: ['Document Security', 'NLE Automation', 'Watermarking'],
    pos: [4.8, 2.5, 1.6],
  },
  {
    id: 'vecktor',
    title: 'VECKTOR & RupiApp',
    branch: 'labs',
    company: 'KP Labs',
    category: 'Quant & Fintech Engineering',
    year: '2026',
    status: 'Live',
    tagline: 'Live Delta Exchange algorithmic execution engine + fintech prototypes.',
    summary:
      'Technical co-founder on VECKTOR (vecktor.in) alongside strategy lead Kirubakaran, running live execution on Delta Exchange, plus experimental fintech builds like RupiApp.',
    role: 'Technical Co-Founder',
    highlights: [
      'Live algorithmic execution on Delta Exchange',
      'Clean separation between strategy logic and execution infra',
    ],
    stack: ['Python', 'Execution Engine', 'Delta Exchange API'],
    pos: [3.6, 3.2, -0.7],
    url: 'https://vecktor.in',
    urlLabel: 'vecktor.in',
  },
  {
    id: 'web-3d',
    title: 'Radaan.tv · Kiru Web · Anamalai',
    branch: 'labs',
    company: 'KP Labs',
    category: 'Public Platforms & Three.js 3D',
    year: '2026',
    status: 'Live',
    tagline: 'Radaan Mediaworks rebuild, Kiru personal site, and Three.js Anamalai Forest.',
    summary:
      'Public web and 3D engineering from KP Labs: full rebuild of Radaan.tv, bespoke personal site for quant strategist Kirubakaran, and an explorable Three.js Western Ghats forest.',
    role: 'Architect & Creative Technologist',
    highlights: [
      'Radaan.tv — flagship Radaan Mediaworks web rebuild',
      'Kiru Personal Website — bespoke dark editorial build',
      'Anamalai Forest — explorable Three.js 3D environment',
    ],
    stack: ['Three.js', 'React', 'WebGL', 'Web Architecture'],
    pos: [5.2, 4.3, 0.9],
    url: 'https://radaan.tv',
    urlLabel: 'radaan.tv',
  },
];
