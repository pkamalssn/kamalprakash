export type LaneId = 'all' | 'film' | 'labs' | 'quant' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  lane: Exclude<LaneId, 'all'>;
  category: string;
  year: string;
  status: 'Released' | 'In Post' | 'Live' | 'Studio' | 'Prototype' | 'Delivered';
  tagline: string;
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
  image?: string;
  featured?: boolean;
}

export const PUBLIC_IDENTITY = {
  name: 'Kamal Prakash',
  monogram: 'KP',
  handle: '@storyteller_kp',
  labsHandle: '@kplabs_inc',
  location: 'Chennai, India',
  coordinates: '13.0827° N, 80.2707° E',
  headline: 'A filmmaker who codes.',
  subheadline: 'Stories have always been the job.',
  bio: 'Tamil screenwriter and director behind KP Film Works, and founder of KP Labs. Engineering cinema-grade worlds, AI-native creative tools, quant execution systems, and high-craft digital platforms from Chennai.',
  background:
    'Started in Electrical & Electronics Engineering and competitive robotics before stepping into Tamil cinema as a writer-director. Today, film, software, VFX pipelines, and web architecture run as one connected studio.',
  pillars: [
    {
      index: '01',
      title: 'Scale & Atmosphere',
      body: 'Brutalist frames, sea-bound horror-adventure, and high-density VFX worlds engineered with Leica-grade restraint.',
    },
    {
      index: '02',
      title: 'Write / Manage / Distribute',
      body: 'Building the operating system for modern film units: WROOM for rooms, KREWHQ for preproduction, SKRIP for secure distribution.',
    },
    {
      index: '03',
      title: 'Ship in Bursts',
      body: 'From 3,000-shot features to Three.js forests, live trading engines, and automated edit bots. Everything is tested in real workflows.',
    },
  ],
  socials: [
    { label: 'X / Storyteller', handle: '@storyteller_kp', url: 'https://x.com/storyteller_kp' },
    { label: 'X / KP Labs', handle: '@kplabs_inc', url: 'https://x.com/kplabs_inc' },
    { label: 'GitHub', handle: 'pkamalssn', url: 'https://github.com/pkamalssn' },
    { label: 'LinkedIn', handle: 'storytellerkp', url: 'https://linkedin.com/in/storytellerkp' },
  ],
};

export const LANES: { id: LaneId; code: string; label: string; description: string }[] = [
  { id: 'all', code: '00', label: 'All Lanes', description: 'Everything cleared for public view' },
  { id: 'film', code: '01', label: 'Film Works', description: 'Features, shorts & post-production slate' },
  { id: 'labs', code: '02', label: 'KP Labs', description: 'AI filmmaking OS, VFX & edit automation' },
  { id: 'quant', code: '03', label: 'Quant & Systems', description: 'Execution engines & fintech engineering' },
  { id: 'web', code: '04', label: 'Web & 3D', description: 'Public sites, personal builds & Three.js' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kingston',
    title: 'Kingston',
    lane: 'film',
    category: 'Feature Film · Fantasy Horror',
    year: '2025',
    status: 'Released',
    tagline: 'Sea-bound fantasy horror built around ~3,000 VFX shots.',
    summary:
      'Written and directed by Kamal Prakash under KP Film Works. A high-scale maritime fantasy-horror adventure driven by atmospheric world-building, creature FX, and relentless coastal tension.',
    role: 'Writer & Director',
    highlights: [
      '~3,000 VFX shots supervised from pre-vis to final DI',
      'Signature brutalist, maritime horror-adventure tone',
      'Built custom preproduction & shot-tracking workflows alongside production',
    ],
    stack: ['Screenwriting', 'Direction', 'VFX Supervision', 'Anamorphic'],
    image: '/images/kingston-frame.jpg',
    featured: true,
  },
  {
    id: 'cbi-ragothaman',
    title: 'CBI Ragothaman',
    lane: 'film',
    category: 'Feature Film · Investigative Thriller',
    year: '2026–27',
    status: 'In Post',
    tagline: 'Currently in post-production following a 54-day multi-state schedule.',
    summary:
      'Next feature film with producer Venu Kunnappilly. Shot across Chennai, Coimbatore, Palakkad, Pollachi, Wayanad, and Mysore, now moving through assembly and post-production.',
    role: 'Writer & Director',
    highlights: [
      '54 shooting days wrapped across Tamil Nadu, Kerala, and Karnataka',
      'Produced in collaboration with Venu Kunnappilly',
      'Currently in active edit & post-production',
    ],
    stack: ['Direction', 'Screenplay', 'Post-Production'],
    featured: true,
  },
  {
    id: 'highway-kaadhali',
    title: 'Highway Kaadhali',
    lane: 'film',
    category: 'Short Film',
    year: 'Archive',
    status: 'Released',
    tagline: 'Early short film exploring momentum, character, and visual storytelling.',
    summary:
      'A foundational short film directed by Kamal Prakash that established his visual grammar and pacing before scaling up to feature-length cinema.',
    role: 'Director',
    highlights: ['Early narrative showcase', 'Character-driven road framing'],
    stack: ['Direction', 'Narrative'],
  },
  {
    id: 'wroom',
    title: 'WROOM',
    lane: 'labs',
    category: 'KP Labs · AI Writers’ Room',
    year: '2026',
    status: 'Live',
    tagline: 'Nine specialized story personas plus a Showrunner in one writers’ room.',
    summary:
      'Part of the Write / Manage / Distribute suite at KP Labs. WROOM is an AI-native writers’ room engineered for screenwriters to stress-test structure, character arcs, and scene beats.',
    role: 'Founder & Architect',
    highlights: [
      'Nine distinct creative personas orchestrated by a Showrunner agent',
      'Built for real screenplay structure and beat-sheet iteration',
      'Flagship writing pillar of KP Labs',
    ],
    stack: ['TypeScript', 'LLM Orchestration', 'Screenwriting Systems'],
    url: 'https://wroomhq.com',
    urlLabel: 'wroomhq.com',
    image: '/images/kplabs-studio.jpg',
    featured: true,
  },
  {
    id: 'krewhq',
    title: 'KREWHQ',
    lane: 'labs',
    category: 'KP Labs · Preproduction OS',
    year: '2026',
    status: 'Live',
    tagline: 'Film preproduction OS with BOBBY AI assistant and offline-first unit ledger.',
    summary:
      'Battle-tested on Kamal Prakash’s own feature sets. KREWHQ unifies scheduling, unit attendance, rate cards, and production prep with BOBBY, its built-in AI preproduction assistant.',
    role: 'Founder & Builder',
    highlights: [
      'BOBBY AI assistant for rapid preproduction breakdowns',
      'Offline-capable unit ledger for real on-set conditions',
      'Used directly on active feature film schedules',
    ],
    stack: ['React', 'Offline-First Sync', 'AI Assistant'],
    url: 'https://krewhq.in',
    urlLabel: 'krewhq.in',
    featured: true,
  },
  {
    id: 'skrip',
    title: 'SKRIP',
    lane: 'labs',
    category: 'KP Labs · Secure Script Distribution',
    year: '2026',
    status: 'Studio',
    tagline: 'NDA-gated, watermarked, multilingual script sharing with reviewer telemetry.',
    summary:
      'The Distribute pillar of KP Labs. Built so writers and producers can share sensitive screenplays safely with dynamic watermarking, version control, NDA gates, and multilingual ingestion.',
    role: 'Founder & Architect',
    highlights: [
      'Dynamic per-reviewer watermarking & NDA gates',
      'Version tracking & reviewer activity logs',
      'Multilingual script ingestion',
    ],
    stack: ['Document Security', 'Watermarking', 'Access Control'],
  },
  {
    id: 'kpfx',
    title: 'KPFX',
    lane: 'labs',
    category: 'KP Labs · VFX Pipeline & Studio',
    year: '2026',
    status: 'Studio',
    tagline: 'Boutique VFX operation with a custom pipeline, EXR round-tripping, and shot ledger.',
    summary:
      'Born from supervising 3,000+ shots on Kingston. KPFX runs lean, high-precision clean-up, CG, and DI-ready EXR deliveries backed by a custom review dashboard and shot cost ledger.',
    role: 'Founder & VFX Supervisor',
    highlights: [
      'Full-size, in-motion internal QC before DI delivery',
      'Automated EXR return pipeline & shot review dashboard',
      'Active commercial & feature VFX deliveries',
    ],
    stack: ['EXR Pipeline', 'Review Dashboard', 'VFX Supervision'],
  },
  {
    id: 'kp-edit-bot',
    title: 'KP Edit Bot & Radaan Event Works',
    lane: 'labs',
    category: 'KP Labs · Automated Edit Tooling',
    year: '2026',
    status: 'Delivered',
    tagline: 'Custom edit-assembly automation powering high-volume event showreel workflows.',
    summary:
      'Built KP Edit Bot to accelerate archival assembly, pacing, and cutdown generation for Radaan Mediaworks event showreels and tribute reels (note: actual showreel videos remain private/unreleased).',
    role: 'Creator & Editor',
    highlights: [
      'Automated archival assembly via KP Edit Bot',
      'Delivered event showreel & branding packages for Radaan',
      'Bridges editorial instinct with scripted timeline automation',
    ],
    stack: ['Edit Automation', 'NLE Scripting', 'Showreel Direction'],
  },
  {
    id: 'vecktor',
    title: 'VECKTOR',
    lane: 'quant',
    category: 'Quant & Algorithmic Execution',
    year: '2026',
    status: 'Live',
    tagline: 'Algorithmic trading infrastructure with live Delta Exchange execution.',
    summary:
      'Technical co-founder alongside strategy lead Kirubakaran. VECKTOR is a disciplined algorithmic execution platform running live strategies with strict risk controls and modular strategy specs.',
    role: 'Technical Co-Founder',
    highlights: [
      'Live execution pipeline on Delta Exchange',
      'Clean separation between strategy logic and execution infra',
      'Built for low-latency reliability and observability',
    ],
    stack: ['Python', 'Execution Engine', 'Delta Exchange API'],
    url: 'https://vecktor.in',
    urlLabel: 'vecktor.in',
    featured: true,
  },
  {
    id: 'rupiapp',
    title: 'RupiApp',
    lane: 'quant',
    category: 'Fintech & Personal Finance Tooling',
    year: 'Archive',
    status: 'Prototype',
    tagline: 'Clean personal finance and rupee-flow utility built in the KP Labs sandbox.',
    summary:
      'An experimental fintech build exploring crisp, zero-clutter financial tracking and fast mobile-first interactions.',
    role: 'Builder',
    highlights: ['Minimalist financial UX', 'Rapid prototype architecture'],
    stack: ['TypeScript', 'Product Design'],
  },
  {
    id: 'radaan-tv',
    title: 'Radaan.tv',
    lane: 'web',
    category: 'Public Platform · Media & Entertainment',
    year: '2026',
    status: 'Live',
    tagline: 'Complete digital rebuild for Radaan Mediaworks’ flagship web presence.',
    summary:
      'Re-engineered and launched Radaan.tv to showcase decades of television, film, and digital media production with modern performance and editorial clarity.',
    role: 'Lead Architect & Builder',
    highlights: [
      'Full platform rebuild and production launch',
      'Showcase for Radaan Mediaworks’ catalog and digital channels',
      'Part of ongoing digital & YouTube creative work with Radaan',
    ],
    stack: ['Web Architecture', 'UI/UX', 'Production Deployment'],
    url: 'https://radaan.tv',
    urlLabel: 'radaan.tv',
    featured: true,
  },
  {
    id: 'kiru-web',
    title: 'Kiru Personal Website',
    lane: 'web',
    category: 'Public Platform · Personal Portfolio',
    year: '2026',
    status: 'Live',
    tagline: 'Bespoke personal website engineered for quant strategist Kirubakaran.',
    summary:
      'Designed and built a sharp, high-contrast personal web presence for Kirubakaran (strategy lead at VECKTOR), translating quantitative thinking into a clean editorial layout.',
    role: 'Designer & Developer',
    highlights: [
      'Custom typography and minimal dark-mode architecture',
      'Built for speed, clarity, and zero bloat',
    ],
    stack: ['React', 'Tailwind CSS', 'Motion'],
  },
  {
    id: 'anamalai-forest',
    title: 'Anamalai Forest',
    lane: 'web',
    category: 'Interactive 3D · WebGL / Three.js',
    year: '2026',
    status: 'Prototype',
    tagline: 'Explorable 3D Three.js forest environment inspired by the Western Ghats.',
    summary:
      'An interactive WebGL exploration built with Three.js, experimenting with atmospheric lighting, terrain depth, and real-time browser rendering of the Anamalai hills.',
    role: 'Creative Technologist',
    highlights: [
      'Real-time 3D scene in Three.js',
      'Atmospheric fog, terrain, and camera navigation',
    ],
    stack: ['Three.js', 'WebGL', 'JavaScript'],
    url: 'https://github.com/pkamalssn/anamalai-forest',
    urlLabel: 'github.com/pkamalssn/anamalai-forest',
  },
];
