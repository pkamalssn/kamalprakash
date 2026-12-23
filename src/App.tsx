import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Command, Compass, Maximize2, Play, Square, User } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDossier } from './components/ProjectDossier';
import { TreeOfLifeCanvas } from './components/TreeOfLifeCanvas';
import {
  BRANCH_META,
  PUBLIC_IDENTITY,
  TIMELINE_NODES,
  type BranchId,
  type TimelineNode,
} from './data/publicProfile';

function useChennaiTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function App() {
  const [activeBranch, setActiveBranch] = useState<BranchId>('all');
  const [activeNode, setActiveNode] = useState<TimelineNode | null>(null);
  const [dossierNode, setDossierNode] = useState<TimelineNode | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const chennaiTime = useChennaiTime();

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

  // Auto-Tour guided exploration loop
  useEffect(() => {
    if (!autoTour) return;
    const step = () => {
      setActiveNode((prev) => {
        const idx = prev ? TIMELINE_NODES.findIndex((n) => n.id === prev.id) : -1;
        const next = TIMELINE_NODES[(idx + 1) % TIMELINE_NODES.length];
        setActiveBranch(next.branch);
        return next;
      });
    };
    if (!activeNode) step();
    const id = setInterval(step, 5500);
    return () => clearInterval(id);
  }, [autoTour, activeNode]);

  const currentMeta = activeNode
    ? BRANCH_META[activeNode.branch]
    : BRANCH_META[activeBranch];
  const accent = currentMeta.accent;

  const handleSelectBranch = (branch: BranchId) => {
    setAutoTour(false);
    setActiveBranch(branch);
    if (branch === 'all') {
      setActiveNode(null);
    } else {
      const first = TIMELINE_NODES.find((n) => n.branch === branch) || null;
      setActiveNode(first);
    }
  };

  const handleSelectNode = (node: TimelineNode) => {
    setAutoTour(false);
    setActiveBranch(node.branch);
    setActiveNode(node);
  };

  const stepNode = (dir: 1 | -1) => {
    setAutoTour(false);
    const curIdx = activeNode ? TIMELINE_NODES.findIndex((n) => n.id === activeNode.id) : -1;
    const nextIdx =
      curIdx === -1
        ? dir === 1
          ? 0
          : TIMELINE_NODES.length - 1
        : (curIdx + dir + TIMELINE_NODES.length) % TIMELINE_NODES.length;
    const next = TIMELINE_NODES[nextIdx];
    setActiveBranch(next.branch);
    setActiveNode(next);
  };

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#040507] text-[#F4EFE6]">
      <TreeOfLifeCanvas
        activeBranch={activeBranch}
        activeNode={activeNode}
        onSelectNode={handleSelectNode}
      />
      <div className="tva-vignette" aria-hidden="true" />

      {/* Responsive HUD */}
      <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3.5 sm:p-6">
        {/* Top Header */}
        <header className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/80 px-3 py-2 backdrop-blur-xl">
              <button
                onClick={() => setAboutOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F4EFE6]/20 font-display text-xs font-extrabold tracking-wider transition-colors hover:border-white"
                style={{ color: accent }}
                title="About Kamal Prakash"
              >
                {PUBLIC_IDENTITY.monogram}
              </button>
              <div>
                <div
                  className="font-mono text-[9.5px] uppercase tracking-[0.18em]"
                  style={{ color: accent }}
                >
                  CHENNAI · {chennaiTime || '--:--'} IST
                </div>
                <h1 className="font-display text-sm sm:text-base font-bold tracking-tight text-[#F4EFE6]">
                  Kamal Prakash
                </h1>
              </div>
            </div>

            {/* Mobile quick actions */}
            <div className="pointer-events-auto flex items-center gap-1.5 sm:hidden">
              <button
                onClick={() => setAutoTour((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl border border-[#F4EFE6]/15 bg-[#07090D]/85 px-2.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#F4EFE6] backdrop-blur-xl"
                style={autoTour ? { borderColor: accent, color: accent } : undefined}
              >
                {autoTour ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>Tour</span>
              </button>
              <button
                onClick={() => setAboutOpen(true)}
                className="rounded-xl border border-[#F4EFE6]/15 bg-[#07090D]/85 p-2 text-[#F4EFE6] backdrop-blur-xl"
                aria-label="About KP"
              >
                <User className="h-4 w-4" style={{ color: accent }} />
              </button>
              <button
                onClick={() => setPaletteOpen(true)}
                className="rounded-xl border border-[#F4EFE6]/15 bg-[#07090D]/85 p-2 text-[#F4EFE6] backdrop-blur-xl"
                aria-label="Open Index"
              >
                <Command className="h-4 w-4" style={{ color: accent }} />
              </button>
            </div>
          </div>

          {/* Branch Filter Strip + Desktop Actions */}
          <div className="pointer-events-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            <nav
              className="flex shrink-0 items-center gap-1 rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/80 p-1 backdrop-blur-xl"
              aria-label="Timeline Branches"
            >
              {(['all', 'film', 'kpfx', 'labs'] as BranchId[]).map((bId) => {
                const b = BRANCH_META[bId];
                const isActive = activeBranch === bId;
                return (
                  <button
                    key={bId}
                    id={`branch-btn-${bId}`}
                    onClick={() => handleSelectBranch(bId)}
                    className={`rounded-lg px-3 py-1.5 font-sans text-[11px] font-semibold tracking-tight transition-all whitespace-nowrap ${
                      isActive ? 'text-[#040507]' : 'text-[#F4EFE6]/65 hover:text-[#F4EFE6]'
                    }`}
                    style={isActive ? { backgroundColor: b.accent } : undefined}
                  >
                    {bId === 'all' ? b.label : `${b.code} · ${b.label}`}
                  </button>
                );
              })}
            </nav>

            <button
              onClick={() => setAutoTour((v) => !v)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE6]/85 backdrop-blur-xl hover:border-white/40 transition-colors"
              style={autoTour ? { borderColor: accent, color: accent } : undefined}
            >
              {autoTour ? <Square className="h-3 w-3" /> : <Compass className="h-3.5 w-3.5" />}
              <span>{autoTour ? 'Stop Tour' : 'Guided Tour'}</span>
            </button>

            <button
              id="open-about-btn"
              onClick={() => setAboutOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE6]/85 backdrop-blur-xl hover:border-white/40 transition-colors"
            >
              <User className="h-3.5 w-3.5" style={{ color: accent }} />
              <span>About</span>
            </button>

            <button
              id="open-command-palette"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4EFE6]/85 backdrop-blur-xl hover:border-white/40 transition-colors"
            >
              <Command className="h-3.5 w-3.5" style={{ color: accent }} />
              <span>Index</span>
              <kbd className="border border-[#F4EFE6]/15 px-1 text-[9px] text-[#7C8089] rounded">
                ⌘K
              </kbd>
            </button>
          </div>
        </header>

        {/* Bottom Row: Desktop Hint + TemPad Guided Card */}
        <div className="flex items-end justify-between gap-4">
          <div className="hidden lg:block rounded-xl border border-[#F4EFE6]/12 bg-[#07090D]/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4EFE6]/55 backdrop-blur-xl">
            DRAG TO ORBIT · SCROLL TO ZOOM · CLICK NODES OR USE GUIDED TOUR
          </div>

          <aside
            className="pointer-events-auto relative w-full sm:w-[420px] rounded-2xl border border-[#F4EFE6]/15 bg-[#07090D]/88 p-4 sm:p-5 backdrop-blur-2xl shadow-2xl"
          >
            <div
              className="absolute top-0 left-5 right-5 h-[2px]"
              style={{ backgroundColor: accent }}
            />

            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: accent }}
              >
                {activeNode
                  ? `${activeNode.company.toUpperCase()} · ${activeNode.year}`
                  : `SACRED TRUNK · ${currentMeta.code}`}
              </span>
              {activeNode && (
                <button
                  onClick={() => setDossierNode(activeNode)}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#F4EFE6]/85 hover:text-white transition-colors"
                >
                  <Maximize2 className="h-3 w-3" style={{ color: accent }} />
                  Full Dossier
                </button>
              )}
            </div>

            <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#F4EFE6]">
              {activeNode ? activeNode.title : currentMeta.title}
            </h2>

            <p className="mt-1.5 font-serif italic text-base sm:text-lg leading-snug text-[#F4EFE6]/85">
              {activeNode ? activeNode.tagline : currentMeta.subtitle}
            </p>

            {/* Guided Stepper & Live Link */}
            <div className="mt-3.5 pt-3 border-t border-[#F4EFE6]/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  id="step-prev-btn"
                  onClick={() => stepNode(-1)}
                  className="inline-flex items-center justify-center rounded-lg border border-[#F4EFE6]/15 bg-[#F4EFE6]/[0.04] p-1.5 text-[#F4EFE6]/80 hover:border-white/40 hover:text-white transition-colors"
                  aria-label="Previous timeline node"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  id="step-next-btn"
                  onClick={() => stepNode(1)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-sans text-xs font-semibold text-[#040507] transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accent }}
                >
                  <span>{activeNode ? 'Next Node' : 'Explore Tree'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {activeNode?.url ? (
                <a
                  href={activeNode.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider hover:underline"
                  style={{ color: accent }}
                >
                  {activeNode.urlLabel || 'Visit'} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7C8089]">
                  {activeNode ? activeNode.role : '3D TIMELINE'}
                </span>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Full TemPad Dossier Drawer */}
      <ProjectDossier node={dossierNode} onClose={() => setDossierNode(null)} />

      {/* About KP Modal */}
      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setAboutOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[#F4EFE6]/15 bg-[#080A0E] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F4EFE6]/10 pb-4">
              <div className="flex items-center gap-4">
                <img
                  src={PUBLIC_IDENTITY.portrait}
                  alt={PUBLIC_IDENTITY.name}
                  className="h-14 w-14 rounded-xl object-cover border border-[#F4EFE6]/20"
                />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B]">
                    {PUBLIC_IDENTITY.location} · {PUBLIC_IDENTITY.coordinates}
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-[#F4EFE6]">
                    {PUBLIC_IDENTITY.name}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setAboutOpen(false)}
                className="font-mono text-xs text-[#7C8089] hover:text-[#F4EFE6]"
              >
                [ESC]
              </button>
            </div>

            <p className="mt-5 font-serif italic text-2xl text-[#F59E0B]">
              “A filmmaker who codes. Stories have always been the job.”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/80 font-sans">
              {PUBLIC_IDENTITY.bio}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {PUBLIC_IDENTITY.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#F4EFE6]/12 bg-[#0E1117] px-3.5 py-2.5 font-mono text-xs text-[#F4EFE6] hover:border-[#F59E0B] transition-colors"
                >
                  <span>{s.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectNode={handleSelectNode}
      />
    </div>
  );
}

export default App;
