import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Command, Film, Globe, Layers, Terminal } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDossier } from './components/ProjectDossier';
import { LANES, PROJECTS, PUBLIC_IDENTITY, type LaneId, type ProjectItem } from './data/publicProfile';

function useChennaiTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setTime(formatted);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const LANE_ICONS: Record<Exclude<LaneId, 'all'>, typeof Film> = {
  film: Film,
  labs: Terminal,
  quant: Layers,
  web: Globe,
};

export function App() {
  const [activeLane, setActiveLane] = useState<LaneId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const chennaiTime = useChennaiTime();

  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 700], [0, 90]);
  const heroImageScale = useTransform(scrollY, [0, 700], [1.03, 1.12]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeLane === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.lane === activeLane);
  }, [activeLane]);

  const publicSites = useMemo(
    () => PROJECTS.filter((p) => Boolean(p.url)),
    []
  );

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F2EFE9] relative overflow-x-hidden">
      <div className="film-grain" aria-hidden="true" />

      {/* Top Navigation / Timecode Bar */}
      <header className="sticky top-0 z-40 border-b border-[#F2EFE9]/10 bg-[#08090B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3.5">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="flex h-8 w-8 items-center justify-center border border-[#F2EFE9]/20 font-display text-xs font-bold tracking-wider text-[#F2EFE9] group-hover:border-[#D49A45] group-hover:text-[#D49A45] transition-colors">
              {PUBLIC_IDENTITY.monogram}
            </span>
            <div className="hidden sm:block">
              <div className="font-display text-xs font-semibold tracking-wider uppercase text-[#F2EFE9]">
                {PUBLIC_IDENTITY.name}
              </div>
              <div className="font-mono text-[10px] text-[#8B8F98]">
                {PUBLIC_IDENTITY.location} · {chennaiTime || '--:--:--'} IST
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B8F98]">
            <a href="#about" className="hover:text-[#F2EFE9] transition-colors">
              01 / About
            </a>
            <a href="#lanes" className="hover:text-[#F2EFE9] transition-colors">
              02 / Lanes
            </a>
            <a href="#sites" className="hover:text-[#F2EFE9] transition-colors">
              03 / Public Sites
            </a>
            <a href="#signal" className="hover:text-[#F2EFE9] transition-colors">
              04 / Signal
            </a>
          </nav>

          <button
            id="open-command-palette"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-2 border border-[#F2EFE9]/15 bg-[#101216] px-3 py-1.5 font-mono text-[11px] text-[#F2EFE9]/80 hover:border-[#D49A45]/60 hover:text-[#F2EFE9] transition-colors"
          >
            <Command className="h-3.5 w-3.5 text-[#D49A45]" />
            <span>Index</span>
            <kbd className="hidden sm:inline-block border border-[#F2EFE9]/15 px-1.5 py-0.5 text-[10px] text-[#8B8F98]">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative border-b border-[#F2EFE9]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D49A45] mb-6">
                KP Film Works · KP Labs · {PUBLIC_IDENTITY.coordinates}
              </div>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.03em] leading-[0.95] text-[#F2EFE9]">
                {PUBLIC_IDENTITY.headline}
              </h1>

              <p className="mt-5 font-serif italic text-2xl sm:text-3xl text-[#F2EFE9]/80">
                “{PUBLIC_IDENTITY.subheadline}”
              </p>

              <p className="mt-7 max-w-xl text-sm sm:text-base leading-relaxed text-[#8B8F98]">
                {PUBLIC_IDENTITY.bio}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#lanes"
                  className="inline-flex items-center gap-2 bg-[#F2EFE9] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#08090B] hover:bg-[#D49A45] transition-colors"
                >
                  Explore the Lanes
                </a>
                <button
                  onClick={() => setSelectedProject(PROJECTS[0])}
                  className="inline-flex items-center gap-2 border border-[#F2EFE9]/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] hover:border-[#D49A45] hover:text-[#D49A45] transition-colors"
                >
                  Featured: Kingston (2025) <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Anamorphic Cinema Frame */}
            <div className="lg:col-span-5">
              <div
                onClick={() => setSelectedProject(PROJECTS[0])}
                className="group cursor-pointer border border-[#F2EFE9]/15 bg-[#101216] p-2.5 transition-colors hover:border-[#D49A45]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#08090B]">
                  <motion.img
                    style={{ y: heroImageY, scale: heroImageScale }}
                    src="/images/kingston-frame.jpg"
                    alt="Kingston — KP Film Works"
                    className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2EFE9]/85">
                    <span>KP Film Works // Kingston</span>
                    <span className="text-[#D49A45]">2.39:1 · ~3,000 VFX</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Ethos Section */}
      <section id="about" className="border-b border-[#F2EFE9]/10 bg-[#0B0D10]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D49A45]">
                01 / Identity & Craft
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F2EFE9]">
                Cinema, software, and systems built under one roof.
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#8B8F98]">
                {PUBLIC_IDENTITY.background}
              </p>

              <div className="mt-8 overflow-hidden border border-[#F2EFE9]/12 aspect-[16/10] bg-[#101216]">
                <img
                  src="/images/kplabs-studio.jpg"
                  alt="KP Labs Cinema and Engineering Studio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {PUBLIC_IDENTITY.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border border-[#F2EFE9]/10 bg-[#101216]/70 p-6 sm:p-8 hover:border-[#F2EFE9]/25 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2EFE9]">
                      {pillar.title}
                    </h3>
                    <span className="font-mono text-xs text-[#D49A45]">{pillar.index}</span>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#8B8F98]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Lanes Showcase */}
      <section id="lanes" className="border-b border-[#F2EFE9]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D49A45]">
                02 / Operating Lanes
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EFE9]">
                What we build & direct.
              </h2>
            </div>

            {/* Lane Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 border border-[#F2EFE9]/12 bg-[#101216] p-1">
              {LANES.map((lane) => {
                const isActive = activeLane === lane.id;
                return (
                  <button
                    key={lane.id}
                    id={`lane-tab-${lane.id}`}
                    onClick={() => setActiveLane(lane.id)}
                    className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#08090B]' : 'text-[#8B8F98] hover:text-[#F2EFE9]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeLanePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#D49A45]"
                      />
                    )}
                    <span className="relative z-10">{lane.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((project, idx) => {
              const Icon = LANE_ICONS[project.lane];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.03 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer border border-[#F2EFE9]/12 bg-[#101216]/80 p-6 flex flex-col justify-between hover:border-[#D49A45]/60 hover:bg-[#13161C] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B8F98]">
                        <Icon className="h-3.5 w-3.5 text-[#D49A45]" />
                        {project.category.split('·')[0].trim()}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-[#F2EFE9]/15 text-[#F2EFE9]/80">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F2EFE9] group-hover:text-[#D49A45] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8B8F98]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#F2EFE9]/10 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#8B8F98]">{project.year}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F2EFE9]/80 group-hover:text-[#D49A45] transition-colors">
                      Open Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Public Sites Directory */}
      <section id="sites" className="border-b border-[#F2EFE9]/10 bg-[#0B0D10]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D49A45]">
            03 / Live Public Surfaces
          </div>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F2EFE9]">
            Public domains & repositories.
          </h2>

          <div className="mt-8 divide-y divide-[#F2EFE9]/10 border-y border-[#F2EFE9]/10">
            {publicSites.map((site) => (
              <a
                key={site.id}
                href={site.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 hover:px-3 transition-all"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-xl font-semibold text-[#F2EFE9] group-hover:text-[#D49A45] transition-colors">
                    {site.title}
                  </span>
                  <span className="font-mono text-xs text-[#8B8F98] hidden sm:inline">
                    {site.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#D49A45]">
                  <span>{site.urlLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer & Signal */}
      <footer id="signal" className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          <div className="md:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D49A45]">
              04 / Signal
            </div>
            <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-[#F2EFE9]">
              Chennai · Film sets, terminals, and things that ship.
            </p>
            <p className="mt-4 font-mono text-[11px] text-[#8B8F98]">
              Public showcase only. Zero private or financial telemetry.
            </p>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-3">
            {PUBLIC_IDENTITY.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="group border border-[#F2EFE9]/12 bg-[#101216] p-4 hover:border-[#D49A45]/60 transition-colors"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B8F98]">
                  {s.label}
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-xs text-[#F2EFE9] group-hover:text-[#D49A45] transition-colors">
                  <span>{s.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </footer>

      <ProjectDossier project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
    </div>
  );
}

export default App;
